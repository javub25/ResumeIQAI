export const getFileSizeInKB = (size: number) => 
{
  const BYTES_TO_KILOBYTES = 1024;
  const KBkeyword = "KB"

  const fileSize = (size / BYTES_TO_KILOBYTES).toFixed(1);

  return fileSize + KBkeyword;
}

export const getUploadedFileInfo = (file: File | undefined) => 
{
  const { size, name } = file!;

  return {
    size,
    name,
  };
}