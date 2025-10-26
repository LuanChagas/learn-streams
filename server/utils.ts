
import * as fs from 'fs/promises';
import * as path from 'path';

export const FILE_NAME = "12884767_3840_2160_60fps.mp4";


export async function getFileStats() {
  const filePath = path.join(process.cwd(), 'server', 'assets', FILE_NAME);

  try {
    const stats = await fs.stat(filePath);
    return { filePath, stats };
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
        message: 'O arquivo não foi encontrado.',
      });
    }
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Ocorreu um erro inesperado ao acessar o arquivo.',
    });
  }
}

export const getByteValue = (value:string | undefined) =>{
  if(!value) return 0
  const arr = value.split("=")
  return parseInt(arr[1])
}