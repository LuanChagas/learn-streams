
import * as fs from "fs";
import { FILE_NAME, getFileStats } from "../utils";
export default defineEventHandler(async (event) => {
  const { filePath, stats } = await getFileStats();
  setResponseHeaders(event, {
    "Content-Type": "video/mp4",
    "Content-Disposition": `attachment; filename="${FILE_NAME}"`,
    "Content-Length": stats.size,
  });
  const readStream = fs.createReadStream(filePath);
  return sendStream(event, readStream);
});
