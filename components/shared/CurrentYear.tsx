import { connection } from "next/server";

async function CurrentYear() {
    await connection(); 
    const currentYear = new Date().getFullYear().toString();

  return <>{currentYear}</>;
}

export default CurrentYear;