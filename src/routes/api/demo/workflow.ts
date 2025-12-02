import { createHook, getWritable } from "workflow";

export async function demo() {
    "use workflow";

    await writeValue();
}

async function writeValue() {
    "use step";

    const writeable = getWritable<string>();
    const writer = writeable.getWriter();
    writer.write("Hello, world!");
    writer.close();
    writer.releaseLock();
}