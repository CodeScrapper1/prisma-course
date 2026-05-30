import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { Role } from "@prisma/client";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true },
      // where: {
      //   AND: [
      //     { isActive: true },
      //     { role: "ADMIN" },
      //     { createdAt: { gte: new Date("2026-01-01") } },
      //   ],
      // },
      // where: { NOT: { role: 'ADMIN' } },
      // where: {
      //   posts: { every: { published: false } },
      // },

      // include: { posts: true },
      orderBy: [{ role: "asc" }, { createdAt: "desc" }],
      take: 10, // LIMIT 10
      skip: 0, // OFFSET 20
    });
    res.status(200).json({
      success: true,
      result: users,
    });
  } catch (error) {
    console.error(error, "error");
  }
};

export const createMany = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.createMany({
      data: [
        { email: "user1@test.com", name: "User 1" },
        { email: "user2@test.com", name: "User 2" },
        { email: "user3@test.com", name: "User 3" },
      ],
      skipDuplicates: true, // ← skip if email already exists
    });

    res.status(200).json({
      success: true,
      result: user,
    });
    console.log(user, "user");
  } catch (error) {
    console.error(error, "error");
  }
};
export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, name, role } = req.body;
    const user = await prisma.user.create({
      data: {
        email,
        name,
        role,
      },
    });

    res.status(200).json({
      success: true,
      result: user,
    });
    console.log(user, "user");
  } catch (error) {
    console.error(error, "error");
  }
};
export const createUserWithPost = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.create({
      data: {
        email: "writer@example.com",
        posts: {
          create: {
            title: "My First Post",
            published: true,
          },
        },
      },
      include: { posts: true }, // return the posts too
    });

    res.status(200).json({
      success: true,
      result: user,
    });
    console.log(user, "user");
  } catch (error) {
    console.error(error, "error");
  }
};

export const getUserByEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.params;

    const user = await prisma.user.findUnique({
      where: { email: email as string },
    });

    res.status(200).json({
      success: true,
      result: user,
    });
    console.log(user, "user");
  } catch (error) {
    console.error(error, "error");
  }
};
export const getUserFirst = async (req: Request, res: Response) => {
  try {
    const { role } = req.params;

    const user = await prisma.user.findFirst({
      where: { role: role as Role },
    });

    res.status(200).json({
      success: true,
      result: user,
    });
    console.log(user, "user");
  } catch (error) {
    console.error(error, "error");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const updated = await prisma.user.update({
      where: { id: parseInt(id as string) },
      data: { name: "John Updated", isActive: false },
    });

    res.status(200).json({
      success: true,
      result: updated,
    });
  } catch (error) {
    console.error(error, "error");
  }
};

export const upsertUser = async (req: Request, res: Response) => {
  try {
    const upserted = await prisma.user.upsert({
      where: { email: "maybe@example.com" },
      create: { email: "maybe@example.com", name: "New User" },
      update: { name: "Updated Name" },
    });
    res.status(200).json({
      success: true,
      result: upserted,
    });
  } catch (error) {
    console.error(error, "error");
  }
};
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await prisma.user.delete({
      where: { id: parseInt(id as string) },
    });
    res.status(200).json({
      success: true,
      result: deleted,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      result: "User not exist",
    });
    console.error(error, "error");
  }
};

export const aggregateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const stats = await prisma.post.aggregate({
      _count: { id: true },
      _avg: { views: true },
      _sum: { views: true },
      _min: { views: true },
      _max: { views: true },
      where: { published: true },
    });

    const total = await prisma.user.count({
      where: { isActive: true },
    });

    const byRole = await prisma.user.groupBy({
      by: ["role"],
      _count: { _all: true },
      orderBy: { _count: { role: "desc" } },
    });
    res.status(200).json({
      success: true,
      result: stats,
      totalUsers: total,
      byRole,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      result: "User not exist",
    });
    console.error(error, "error");
  }
};

export const rawQuery = async (req: Request, res: Response) => {
  try {
    const table = "users";
    const result = await prisma.$queryRawUnsafe(
      `SELECT * FROM "${table}" LIMIT 10`,
    );

    res.status(200).json({
      success: true,
      result: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      result: "User not exist",
    });
    console.error(error, "error");
  }
};
