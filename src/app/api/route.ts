import { NextResponse } from "next/server";
import { demoCollection } from "@/lib/db";

export async function GET() {
  try {
    // const rawDemoData = await demoCollection.find({}).limit(20).toArray();

    // let demoData = rawDemoData.map((item) => ({
    //   ...item,
    //   _id: item._id.toString(),
    // }));

    const testData = {
        "message": "server runs."
    }

    return NextResponse.json(testData, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch demo data:", error);
    return NextResponse.json(
      { error: "Failed to fetch demo data" },
      { status: 500 }
    );
  }
}