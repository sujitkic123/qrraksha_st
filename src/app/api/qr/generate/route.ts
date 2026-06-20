import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import QRCode from 'qrcode';

export async function POST(request: Request) {
try {
const body = await request.json();


const {
  quantity: bodyQuantity,
  count: bodyCount,
  user_id: bodyUserId,
  userId: bodyUserIdAlt,
} = body;

const quantity = bodyQuantity || bodyCount || 1;
const user_id = bodyUserId || bodyUserIdAlt;

if (!user_id) {
  return NextResponse.json(
    {
      success: false,
      error: 'User ID is required',
    },
    { status: 400 }
  );
}

console.log('Generating QR for User:', user_id);

// Get reseller profile
let { data: reseller, error: resellerError } = await supabase
  .from('resellers')
  .select('*')
  .eq('user_id', user_id)
  .maybeSingle();

// console.log('Reseller:', reseller);
// console.log('Reseller Error:', resellerError);

// Auto create reseller if not found
if (!reseller) {
  console.log('Reseller not found. Creating new reseller profile...');

  const defaultSlug = `user-${Date.now()}`;

  const { data: newReseller, error: createError } = await supabase
    .from('resellers')
    .insert([
      {
        user_id,
        custom_domain: defaultSlug,
        qr_quota: 10,
      },
    ])
    .select()
    .single();

  if (createError) {
    console.error('Create Reseller Error:', createError);

    return NextResponse.json(
      {
        success: false,
        error: createError.message,
      },
      { status: 500 }
    );
  }

  reseller = newReseller;
}

const slug = reseller.custom_domain || 'u';
const quota = reseller.qr_quota || 0;

// Existing QRs with same slug
const { data: slugCodes, error: slugError } = await supabase
  .from('qr_codes')
  .select('qr_unique_id')
  .like('qr_unique_id', `${slug}-%`);

if (slugError) throw slugError;

// User QR Count
const { count: userCount, error: countError } = await supabase
  .from('qr_codes')
  .select('*', {
    count: 'exact',
    head: true,
  })
  .eq('user_id', user_id);

if (countError) throw countError;

const currentCount = userCount || 0;
const remaining = Math.max(0, quota - currentCount);

if (quota > 0 && quantity > remaining) {
  return NextResponse.json(
    {
      success: false,
      error:
        remaining === 0
          ? 'Your QR generation limit has ended.'
          : `You only have ${remaining} QR codes remaining.`,
    },
    { status: 403 }
  );
}

let maxSerial = 0;

if (slugCodes?.length) {
  slugCodes.forEach((code) => {
    const parts = code.qr_unique_id.split('-');
    const serial = parseInt(parts[parts.length - 1]);

    if (!isNaN(serial) && serial > maxSerial) {
      maxSerial = serial;
    }
  });
}

const generatedCodes = [];
const startSerial = maxSerial + 1;

for (let i = 0; i < quantity; i++) {
  const serial = startSerial + i;

  const qr_unique_id = `${slug}-${String(serial).padStart(2, '0')}`;

  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL || 'https://nfctool.com'
  ).replace(/\/$/, '');

  const scan_url = `${appUrl}/${qr_unique_id}`;

  const qr_image_url = await QRCode.toDataURL(scan_url, {
    width: 512,
    margin: 2,
  });

  const qrData = {
    qr_unique_id,
    scan_url,
    qr_image_url,
    status: 'paused',
    is_activated: false,
    user_id,

    call_enabled: true,
    whatsapp_enabled: true,
    emergency_enabled: true,
    show_owner_name: false,
    require_otp: false,
  };

  const { data, error } = await supabase
    .from('qr_codes')
    .insert([qrData])
    .select()
    .single();

  if (error) throw error;

  generatedCodes.push(data);
}

return NextResponse.json({
  success: true,
  message: `${quantity} QR code(s) generated successfully`,
  qr_codes: generatedCodes,
});


} catch (error: any) {
console.error('QR Generation Error:', error);

return NextResponse.json(
  {
    success: false,
    error: error.message,
  },
  { status: 500 }
);

}
}



// import { NextResponse } from 'next/server';
// import { supabase } from '@/lib/supabase';
// import QRCode from 'qrcode';

// export async function POST(request: Request) {
//     try {
//         const body = await request.json();
        
        
//         const {
//             quantity: bodyQuantity,
//             count: bodyCount,
//             user_id: bodyUserId,
//             userId: bodyUserIdAlt
//         } = body;
   

//         const quantity = bodyQuantity || bodyCount || 1;
//         const user_id = bodyUserId || bodyUserIdAlt;

//         if (!user_id) {
//             return NextResponse.json({ success: false, error: "User ID is required" }, { status: 400 });
//         }

//         // 1. Get Reseller Slug for prefixing
//         const { data: reseller, error: resellerError } = await supabase
//             .from('resellers')
//             .select('custom_domain, qr_quota')
//             .eq('user_id', user_id)
//             .single();

          
//         if (resellerError || !reseller) {
//             return NextResponse.json({ success: false, error: "Reseller profile not found" }, { status: 404 });
//         }
    


//         const slug = reseller.custom_domain || 'u'; // Default to 'u' if no slug
//         const quota = reseller.qr_quota || 0;

//         // 2. Find the highest existing serial for this SLUG to avoid collisions
//         // We search globally by slug prefix because multiple users might have had the same slug 
//         // (e.g. if a reseller was deleted and recreated)
//         const { data: slugCodes, error: slugError } = await supabase
//             .from('qr_codes')
//             .select('qr_unique_id')
//             .like('qr_unique_id', `${slug}-%`);

//         if (slugError) throw slugError;

//         // 3. Check Quota (Per User)
//         const { count: userCount, error: countError } = await supabase
//             .from('qr_codes')
//             .select('*', { count: 'exact', head: true })
//             .eq('user_id', user_id);

//         if (countError) throw countError;

//         const currentCount = userCount || 0;
//         const remaining = Math.max(0, quota - currentCount);

//         if (quota > 0 && quantity > remaining) {
//             return NextResponse.json({ 
//                 success: false, 
//                 error: remaining === 0 
//                     ? `Your QR generation limit has ended. You cannot generate any more QR codes.` 
//                     : `You only have ${remaining} QR codes left in your limit, but you are trying to generate ${quantity}. Please enter a number up to ${remaining}.` 
//             }, { status: 403 });
//         }

//         let maxSerial = 0;
//         if (slugCodes && slugCodes.length > 0) {
//             slugCodes.forEach(code => {
//                 const parts = code.qr_unique_id.split('-');
//                 const serialStr = parts[parts.length - 1];
//                 const serial = parseInt(serialStr);
//                 if (!isNaN(serial) && serial > maxSerial) {
//                     maxSerial = serial;
//                 }
//             });
//         }

//         const generatedCodes = [];
//         const startSerial = maxSerial + 1;

//         for (let i = 0; i < quantity; i++) {
//             const serial = startSerial + i;
//             // FORMAT: [slug]-[serial] -> e.g. akash-01
//             // This ensures URL uniqueness while keeping sequential numbering per user
//             const qr_unique_id = `${slug}-${serial.toString().padStart(2, '0')}`;

//             const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://nfctool.com').replace(/\/$/, '');
//             const scan_url = `${appUrl}/${qr_unique_id}`;

//             const qr_image_url = await QRCode.toDataURL(scan_url, {
//                 margin: 2,
//                 width: 512,
//                 color: {
//                     dark: '#000000', 
//                     light: '#ffffff'
//                 }
//             });

//             const qrData = {
//                 qr_unique_id,
//                 scan_url,
//                 qr_image_url,
//                 status: 'paused', 
//                 is_activated: false,
//                 user_id: user_id,
//                 call_enabled: true,
//                 whatsapp_enabled: true,
//                 emergency_enabled: true,
//                 show_owner_name: false,
//                 require_otp: false, 
//             };

//             const { data, error } = await supabase
//                 .from('qr_codes')
//                 .insert([qrData])
//                 .select()
//                 .single();

//             if (error) throw error;
//             generatedCodes.push(data);
//         }

//         return NextResponse.json({
//             success: true,
//             message: `${quantity} QR code(s) generated starting from #${startSerial}`,
//             qr_codes: generatedCodes
//         });
//     } catch (error: any) {
//         console.error("QR Generation Error:", error);
//         return NextResponse.json({ success: false, error: error.message }, { status: 500 });
//     }
// }
