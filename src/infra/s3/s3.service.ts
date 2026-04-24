import { PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { s3 } from './s3.config';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuid } from 'uuid';

export class S3Service {
  private bucket = process.env.AWS_BUCKET_NAME!;

  async uploadFile(file: Express.Multer.File) {
    //const fileName = `${uuid()}-${file.originalname}`;
    const originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');

    const fileName = `${uuid()}-${originalName}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: fileName,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );

    return fileName;
  }

  async getFileUrl(fileName: string) {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: fileName,
    });

    return await getSignedUrl(s3, command, { expiresIn: 60 * 5 }); // 5 min
  }
}