import { Protocol } from '@aws-sdk/client-s3';

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns : [
            {
                protocol: "https",
                hostname: ""
            }
        ]
    }
};

export default nextConfig;
