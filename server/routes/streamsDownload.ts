
import * as fs from "fs";
import { FILE_NAME, getByteValue, getFileStats } from "../utils";

export default defineEventHandler(async (event) => {
  const { filePath, stats } = await getFileStats();
  const fileSize = stats.size;
  const range = getHeader(event, "Range");


  const start = getByteValue(range);
  const end = fileSize - 1;
  const contentLength = end - start + 1;

  setResponseStatus(event, 206);
  setResponseHeaders(event, {
    "Content-Type": "video/mp4",
    "Content-Disposition": `attachment; filename="${FILE_NAME}"`,
    "Content-Range": `bytes ${start}-${end}/${fileSize}`,
    "Content-Length": contentLength.toString(),
    "Accept-Ranges": "bytes",
  });

  const readStream = fs.createReadStream(filePath, { start, end });
  return sendStream(event, readStream);
});
