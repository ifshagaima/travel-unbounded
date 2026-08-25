import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export const runtime = "nodejs";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[+]?[0-9\s()-]{7,20}$/.test(phone);
}

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      destination,
      travelDate,
      travelers,
      message = ""
    } = body;

    if (!name || !email || !phone || !destination || !travelDate || travelers === undefined) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (String(name).trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid name." },
        { status: 400 }
      );
    }

    if (!isValidEmail(String(email).trim())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidPhone(String(phone).trim())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const date = new Date(travelDate);
    if (Number.isNaN(date.getTime())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid travel date." },
        { status: 400 }
      );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    if (date < today) {
      return NextResponse.json(
        { success: false, message: "Travel date cannot be in the past." },
        { status: 400 }
      );
    }

    const travelerCount = Number(travelers);
    if (!Number.isInteger(travelerCount) || travelerCount < 1 || travelerCount > 50) {
      return NextResponse.json(
        { success: false, message: "Travelers must be between 1 and 50." },
        { status: 400 }
      );
    }

    if (String(destination).trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please select a destination." },
        { status: 400 }
      );
    }

    if (String(message).length > 1000) {
      return NextResponse.json(
        { success: false, message: "Message is too long." },
        { status: 400 }
      );
    }

    await connectDB();

    const enquiry = await Enquiry.create({
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      destination: String(destination).trim(),
      travelDate: date,
      travelers: travelerCount,
      message: String(message).trim()
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Our travel expert will contact you within 24 hours.",
        enquiryId: enquiry._id.toString()
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .select("-__v")
      .lean();

    return NextResponse.json({ success: true, enquiries });
  } catch (error) {
    console.error("Enquiry GET error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to fetch enquiries." },
      { status: 500 }
    );
  }
}
