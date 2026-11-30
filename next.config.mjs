import fs from "node:fs";
import path from "node:path";
const posterSizes={hero:[640,1280],labs:[640,960],mentor:[640,960],coaching:[640,960]};
const availablePosters=Object.entries(posterSizes).filter(([name,sizes])=>sizes.every(size=>{try{const filename=path.join(process.cwd(),"public","posters",name+"-"+size+".webp");const b=fs.readFileSync(filename);return b.length>=12&&b.length<=180000&&b.subarray(0,4).toString()==="RIFF"&&b.subarray(8,12).toString()==="WEBP";}catch{return false;}})).map(([name])=>name).join(",");
export default {
  poweredByHeader:false,
  env:{NEXT_PUBLIC_ST_POSTERS:availablePosters},
  // Temporary redirects while the old curriculum and role workflows are being rebuilt.
  async redirects(){return [{"source":"/course/1","destination":"/course/ai","permanent":false},{"source":"/course/2","destination":"/course/web","permanent":false},{"source":"/course/3","destination":"/course/algorithms","permanent":false},{"source":"/course/1/learn","destination":"/course/ai","permanent":false},{"source":"/course/2/learn","destination":"/course/web","permanent":false},{"source":"/course/3/learn","destination":"/course/algorithms","permanent":false},{"source":"/course/:id/learn","destination":"/course/:id","permanent":false},{"source":"/GamifiedDashboard","destination":"/student","permanent":false},{"source":"/MentorDashboard","destination":"/legacy/mentor","permanent":false},{"source":"/AdminDashboard","destination":"/legacy/admin","permanent":false},{"source":"/parent-view","destination":"/legacy/parent","permanent":false},{"source":"/auth","destination":"/legacy/auth","permanent":false}];},
  async headers(){return [{source:"/sw.js",headers:[{key:"Cache-Control",value:"no-cache, no-store, must-revalidate"},{key:"Service-Worker-Allowed",value:"/"}]},{source:"/:path*",headers:[
    {key:"X-Content-Type-Options",value:"nosniff"},
    {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
    {key:"X-Frame-Options",value:"DENY"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
  ]}]}
};