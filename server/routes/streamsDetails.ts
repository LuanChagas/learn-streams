import { getFileStats } from "../utils";


export default defineEventHandler(async (_event) => {
  const { stats } = await getFileStats();

  return stats
});
