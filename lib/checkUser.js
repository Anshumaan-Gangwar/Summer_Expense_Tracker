import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function checkUser() {
  // Get currently logged in Clerk user
  const user = await currentUser();
  console.log("checkUser running")

  // If no user logged in
  if (!user) {
    return null;
  }

  try {
    // Check if user already exists in DB
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
    });

    // If exists, return existing user
    if (loggedInUser) {
      return loggedInUser;
    }

    // Otherwise create new user
    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        imageUrl: user.imageUrl,
      },
    });

    return newUser;
  } catch (error) {
    console.error("Error checking/creating user:", error);

    return null;
  }
}