import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const updateManyPosts = async (req: Request, res: Response) => {
  try {
    const count = await prisma.post.updateMany({
      // where: { published: false, authorId: 5 },
      data: { published: true },
    });
    res.status(200).json({
      success: true,
      result: count,
    });
  } catch (error) {
    console.error(error, "error");
  }
};

export const transaction = async (req: Request, res: Response) => {
  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Debit sender
      const sender = await tx.user.update({
        where: { id: "5" },
        data: { age: 12 },
      });

      // 3. Credit receiver
      const receiver = await tx.post.update({
        where: { id: "fgdge433" },
        data: { title: "second post" },
      });
      return { sender, receiver };
    });
    res.status(200).json({
      success: true,
      result: result,
    });
  } catch (error) {
    console.error(error, "error");
    res.status(500).json({
      success: false,
      result: null,
    });
  }
};
