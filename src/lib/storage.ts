import "server-only";

import {
    S3Client,
    GetObjectCommand,
} from "@aws-sdk/client-s3";

const storage = new S3Client({
    endpoint: process.env.AWS_ENDPOINT,
    region: "us-east-1",
    forcePathStyle: true,
});

export async function getObject(key: string) {
    return storage.send(
        new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET,
            Key: key,
        })
    );
}