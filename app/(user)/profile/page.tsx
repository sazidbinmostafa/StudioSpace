
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  UserRound,
  Mail,
  LayoutDashboard,
  PlusCircle,
  Building2,
  CalendarDays,
  ArrowRight,
  Pencil,
  Loader2,
  Upload,
} from "lucide-react";

import { useSession, authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

function Profile() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState("");

  const handleEdit = () => {
    setName(user?.name || "");
    setPreviewImage(user?.image || "");
    setSelectedImage(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setName(user?.name || "");
    setPreviewImage(user?.image || "");
    setSelectedImage(null);
  };

  const handleUpdateProfile = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required.");
      return;
    }

    try {
      setLoading(true);

      let imageUrl = user?.image || null;

      // Upload selected image to ImgBB
      if (selectedImage) {
        const formData = new FormData();
        formData.append("image", selectedImage);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          toast.error(uploadResult.message || "Image upload failed.");
          return;
        }

        imageUrl = uploadResult.imageUrl;
      }

      // Update Better Auth user information
      const { error } = await authClient.updateUser({
        name: name.trim(),
        ...(selectedImage ? { image: imageUrl! } : {}),
      });

      if (error) {
        toast.error(error.message || "Failed to update profile.");
        return;
      }

      toast.success("Profile updated successfully!");

      setSelectedImage(null);
      setPreviewImage(imageUrl || "");
      setIsEditing(false);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const profileLinks = [
    {
      title: "Dashboard",
      description: "View your account dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Add New Studio",
      description: "Share your creative space",
      href: "/dashboard/add-studio",
      icon: PlusCircle,
    },
    {
      title: "My Studio Listings",
      description: "Manage your studio listings",
      href: "/dashboard/my-listings",
      icon: Building2,
    },
    {
      title: "My Bookings",
      description: "Manage your studio bookings",
      href: "/dashboard/my-bookings",
      icon: CalendarDays,
    },
  ];

  if (isPending) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-24">
        <div className="h-64 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <UserRound size={48} className="text-purple-500" />
        <h1 className="mt-5 text-2xl font-bold">Sign in to view your profile</h1>
        <p className="mt-2 text-muted-foreground">
          Please log in to access your StudioSpace account.
        </p>
        <Button className="mt-6 hover:bg-purple-500">
          <Link href="/login">Go to Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
            My Account
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            My Profile
          </h1>
          <p className="mt-3 text-muted-foreground">
            Manage your personal information and StudioSpace activities.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-36 bg-linear-to-r from-purple-700 via-purple-600 to-violet-500 sm:h-44" />

          <div className="px-6 pb-8 sm:px-9">
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-purple-500/15 text-3xl font-bold text-purple-500 sm:h-32 sm:w-32">
                {previewImage || user.image ? (
                  <Image
                    src={previewImage || user.image!}
                    alt={user.name || "Profile"}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                ) : (
                  user.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 pb-1 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    StudioSpace Member
                  </p>
                </div>

                {!isEditing && (
                  <Button
                    type="button"
                    onClick={handleEdit}
                    variant="outline"
                    className="gap-2 border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-500"
                  >
                    <Pencil size={16} />
                    Edit Profile
                  </Button>
                )}
              </div>
            </div>

            {/* Account Information */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your account details.
              </p>

              {isEditing ? (
                <form onSubmit={handleUpdateProfile}>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={user.email}
                        disabled
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Profile Photo</Label>

                      <label
                        htmlFor="image"
                        className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-background px-6 py-8 text-center transition hover:border-purple-500 hover:bg-purple-500/5"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/10 text-purple-500">
                          <Upload size={22} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            Click to upload your profile photo
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            PNG, JPG or WEBP (Max. 5MB)
                          </p>
                        </div>

                        <Input
                          id="image"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0];

                            if (!file) return;

                            if (!file.type.startsWith("image/")) {
                              toast.error("Please select a valid image.");
                              event.target.value = "";
                              return;
                            }

                            if (file.size > 5 * 1024 * 1024) {
                              toast.error("Image must be smaller than 5 MB.");
                              event.target.value = "";
                              return;
                            }

                            setSelectedImage(file);
                            setPreviewImage(URL.createObjectURL(file));
                          }}
                        />
                      </label>

                      {selectedImage && (
                        <p className="text-xs text-purple-500">
                          Selected: {selectedImage.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-purple-600 text-white hover:bg-purple-700"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      disabled={loading}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-background p-5">
                    <div className="flex items-center gap-3 text-purple-500">
                      <UserRound size={19} />
                      <span className="text-sm font-medium">Full Name</span>
                    </div>
                    <p className="mt-3 font-semibold">
                      {user.name || "Not provided"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-background p-5">
                    <div className="flex items-center gap-3 text-purple-500">
                      <Mail size={19} />
                      <span className="text-sm font-medium">Email Address</span>
                    </div>
                    <p className="mt-3 break-all font-semibold">
                      {user.email}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-10">
          <h3 className="text-xl font-bold">Your StudioSpace Activities</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Quickly access your account features.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {profileLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  href={item.href}
                  key={item.title}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={18}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-purple-500"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Profile;
