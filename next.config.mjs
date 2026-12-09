
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns : [
            {
                protocol: "https",
                hostname: "quiosco-bucket-948102249704-us-east-2-an.s3.us-east-2.amazonaws.com"
            }
        ]
    }
};

export default nextConfig;
