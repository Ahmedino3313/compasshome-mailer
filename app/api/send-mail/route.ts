import { NextRequest, NextResponse } from "next/server";
import { transporter } from "@/lib/transporter";
import { renderEmail } from "@/lib/render-email";
import cloudinary from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const recipientEmail = formData.get("recipientEmail") as string;
    const customerName = formData.get("customerName") as string;
    const documentTitle = formData.get("documentTitle") as string;
    const message = formData.get("message") as string;

    const file = formData.get("file") as File | null;

    let documentUrl: string | undefined;

    const attachments = [];

    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());

      // Upload file to Cloudinary
      const uploadResult = await new Promise<any>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              resource_type: "raw",
              folder: "compass-home-documents",
              public_id: `${Date.now()}-${file.name.replace(/\.[^/.]+$/, "")}`,
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          )
          .end(buffer);
      });

      documentUrl = uploadResult.secure_url;

      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type,
      });
    }

    const html = await renderEmail({
      customerName,
      documentTitle,
      message,
      documentUrl,
    });

    await transporter.sendMail({
      from: `"Compass Home" <${process.env.SMTP_USER}>`,
      to: recipientEmail,
      subject: documentTitle,
      html,
      attachments,
    });

    return NextResponse.json({
      success: true,
      recipient: recipientEmail,
      attachment: file?.name ?? null,
      documentUrl,
      message: "Email sent successfully!",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email.",
      },
      { status: 500 }
    );
  }
}