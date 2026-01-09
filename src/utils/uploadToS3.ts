import RNFS from 'react-native-fs';

type MediaType = {
  uri: string;
  fileName: string;
  type: string;
  fileSize?: number;
};

export const uploadToS3 = async (
  uploadUrl: string,
  file: MediaType,
  onProgress?: (percent: number) => void
): Promise<boolean> => {
  try {
    // Remove 'file://' prefix if present
    const filePath = file.uri.replace('file://', '');

    const uploadResult = await RNFS.uploadFiles({
      toUrl: uploadUrl,
      files: [
        {
          name: 'file', // S3 presigned URL ignores the name, but required by RNFS
          filename: file.fileName,
          filepath: filePath,
          filetype: file.type,
        },
      ],
      method: 'PUT',
      headers: {
        'Content-Type': file.type,
      },
      // Progress callback
      progress: (event) => {
        const percent = Math.round((event.totalBytesSent / event.totalBytesExpectedToSend) * 100);
        onProgress?.(percent);
      },
    //   progressDivider: 1, // call progress every 1%
    }).promise;

    if (uploadResult.statusCode >= 200 && uploadResult.statusCode < 300) {
      return true;
    } else {
      console.log('S3 upload failed status:', uploadResult.statusCode);
      throw new Error('Upload failed');
    }
  } catch (error) {
    console.log('S3 upload error:', error);
    throw error;
  }
};
