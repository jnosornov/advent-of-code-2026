import fs from "fs";
import readline from "readline";

// >> node streams && function generators
export async function* readLines(path, { skipEmpty = true } = {}) {
  const fileStream = fs.createReadStream(path);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  try {
    for await (const line of rl) {
      if (skipEmpty && line.trim() === "") continue;
      yield line;
    }
  } finally {
    // >> ensure stream closes even when the loop breaks out
    rl.close();
    fileStream.destroy();
  }
}
