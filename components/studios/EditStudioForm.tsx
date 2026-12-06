
"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save, X, Upload } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import Image from "next/image";
import { getClientToken } from "@/lib/clientToken";

const categories = [
    "Photo Studio",
    "Film Stage",
    "Podcast Lounge",
    "Music Suite",
    "Workshop",
    "Art Studio",
    "Dance Studio",
    "Other",
];

const availableAmenities = [
    "Professional Lighting",
    "Soundproofing",
    "Green Screen",
    "Air Conditioning",
    "High-Speed Wi-Fi",
    "Parking",
    "Makeup Room",
    "Changing Room",
    "Audio Equipment",
    "Photography Backdrops",
];

interface Studio {
    _id: string;
    title: string;
    category: string;
    hourlyRate: number;
    securityDeposit: number;
    maxCapacity: number;
    location: string;
    address: string;
    imageUrl: string;
    amenities: string[];
    overview: string;
    owner: {
        name: string;
        email: string;
    };
}

function EditStudioForm() {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const id = params.id;

    const { data: session, isPending } = authClient.useSession();

    const [studio, setStudio] = useState<Studio | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewImage, setPreviewImage] = useState("");

    // Fetch existing studio information
    useEffect(() => {
        if (isPending || !session?.user?.email || !id) return;
        const fetchStudio = async () => {
            
        const token = await getClientToken();
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios/${id}`, {
                    headers: {
                        authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch studio.");
                }

                if (data.owner?.email !== session.user.email) {
                    throw new Error("You are not authorized to edit this studio.");
                }

                setStudio(data);
                setSelectedAmenities(data.amenities || []);
                setPreviewImage(data.imageUrl || "");

            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStudio();
    }, [id, isPending, session?.user?.email]);

    // Image selection
    const handleImageChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            toast.error("Please select a JPG, PNG, or WEBP image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        if (previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
        event.target.value = "";
    };

    // Remove selected image
    const removeImage = () => {
        if (previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(null);
        setPreviewImage("");
    };

    // Amenity selection
    const handleAmenityChange = (amenity: string) => {
        setSelectedAmenities((previous) =>
            previous.includes(amenity)
                ? previous.filter((item) => item !== amenity)
                : [...previous, amenity]
        );
    };

    // Update studio
    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!session?.user?.email || !studio) return;

        if (!previewImage) {
            toast.error("Please select a studio image.");
            return;
        }

        try {
            setUpdating(true);

            const form = event.currentTarget;
            const formData = new FormData(form);

            let imageUrl = studio.imageUrl;

            // Upload new image to ImgBB if selected
            if (selectedImage) {
                const imageData = new FormData();
                imageData.append("image", selectedImage);

                const uploadResponse = await fetch("/api/upload", {
                    method: "POST",
                    body: imageData,
                });

                const uploadResult = await uploadResponse.json();

                if (!uploadResponse.ok) {
                    throw new Error(
                        uploadResult.message || "Image upload failed."
                    );
                }

                imageUrl = uploadResult.imageUrl;
            }

            const updatedStudio = {
                title: formData.get("title"),
                category: formData.get("category"),
                hourlyRate: Number(formData.get("hourlyRate")),
                securityDeposit: Number(formData.get("securityDeposit")),
                maxCapacity: Number(formData.get("maxCapacity")),
                location: formData.get("location"),
                address: formData.get("address"),
                imageUrl: imageUrl,
                amenities: selectedAmenities,
                overview: formData.get("overview"),
            };
            const token = await getClientToken();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios/${id}`, {
                    method: "PATCH",
                    headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: session.user.email,
                        ...updatedStudio,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update studio."
                );
            }

            toast.success("Studio updated successfully!");

            router.push(`/studios/${id}`);
            router.refresh();

        } catch (error) {
            console.error("Update Studio Error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setUpdating(false);
        }
    }

    // Loading states
    if (isPending || loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-muted-foreground">
                    Loading studio information...
                </p>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-2xl font-bold">Login Required</h2>
                <p className="mt-2 text-muted-foreground">
                    Please log in to edit your studio.
                </p>
                <Button
                    onClick={() => router.push("/login")}
                    className="mt-5 bg-purple-600 text-white hover:bg-purple-700"
                >
                    Login
                </Button>
            </div>
        );
    }

    if (!studio) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-2xl font-bold">Studio Not Found</h2>
                <p className="mt-2 text-muted-foreground">
                    We could not find this studio or you {"don't"} have permission to edit it.
                </p>
                <Button
                    onClick={() => router.push("/my-listings")}
                    className="mt-5 bg-purple-600 text-white hover:bg-purple-700"
                >
                    Back to My Listings
                </Button>
            </div>
        );
    }

    return (
        <Card className="overflow-hidden border-border bg-card shadow-lg shadow-purple-500/5">
            <CardHeader className="border-b border-border px-6 py-6 sm:px-8">
                <CardTitle className="text-xl font-bold">
                    Edit Studio Information
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Update your studio details and keep your listing current.
                </p>
            </CardHeader>

            <CardContent className="px-6 py-7 sm:px-8">
                <form onSubmit={handleSubmit} className="space-y-7">

                    {/* Studio Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title">Studio Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            defaultValue={studio.title}
                            placeholder="e.g. The Creative Loft"
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <Label htmlFor="category">Studio Category *</Label>
                        <select
                            id="category"
                            name="category"
                            defaultValue={studio.category}
                            required
                            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="" disabled>
                                Select studio category
                            </option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Studio Image Upload */}
                    <div className="space-y-3">
                        <div>
                            <Label>Studio Image *</Label>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Upload a new image if you want to replace the existing one.
                            </p>
                        </div>

                        {!previewImage ? (
                            <label
                                htmlFor="studioImage"
                                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background px-5 py-10 text-center transition hover:border-purple-500 hover:bg-purple-500/5"
                            >
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-purple-500/10 text-purple-500">
                                    <Upload size={25} />
                                </div>

                                <p className="text-sm font-semibold">
                                    Click to upload studio image
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    JPG, PNG or WEBP · Maximum 5 MB
                                </p>

                                <Input
                                    id="studioImage"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        ) : (
                            <div className="relative aspect-video max-w-md overflow-hidden rounded-xl border border-border">
                                <Image
                                    width={800}
                                    height={450}
                                    unoptimized
                                    src={previewImage}
                                    alt="Studio preview"
                                    className="h-full w-full object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-500"
                                    aria-label="Remove image"
                                >
                                    <X size={18} />
                                </button>

                                <span className="absolute bottom-3 left-3 rounded-md bg-purple-600 px-3 py-1 text-xs font-medium text-white">
                                    Studio Image
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Pricing */}
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="hourlyRate">
                                Hourly Rate (৳) *
                            </Label>
                            <Input
                                id="hourlyRate"
                                name="hourlyRate"
                                type="number"
                                min="1"
                                defaultValue={studio.hourlyRate}
                                placeholder="e.g. 5000"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="securityDeposit">
                                Security Deposit (৳) *
                            </Label>
                            <Input
                                id="securityDeposit"
                                name="securityDeposit"
                                type="number"
                                min="0"
                                defaultValue={studio.securityDeposit}
                                placeholder="e.g. 10000"
                                required
                            />
                        </div>
                    </div>

                    {/* Capacity */}
                    <div className="space-y-2">
                        <Label htmlFor="maxCapacity">
                            Maximum Capacity *
                        </Label>
                        <Input
                            id="maxCapacity"
                            name="maxCapacity"
                            type="number"
                            min="1"
                            defaultValue={studio.maxCapacity}
                            placeholder="e.g. 15 people"
                            required
                        />
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <Label htmlFor="location">
                            City / Location *
                        </Label>
                        <Input
                            id="location"
                            name="location"
                            defaultValue={studio.location}
                            placeholder="e.g. Dhaka, Bangladesh"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address">Full Address *</Label>
                        <Input
                            id="address"
                            name="address"
                            defaultValue={studio.address}
                            placeholder="Enter your studio's full address"
                            required
                        />
                    </div>

                    {/* Amenities */}
                    <div className="space-y-3">
                        <div>
                            <Label>Amenities & Facilities</Label>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Select everything available at your studio.
                            </p>
                        </div>

                        <div className="grid gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-2">
                            {availableAmenities.map((amenity) => (
                                <label
                                    key={amenity}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg p-2 text-sm transition hover:bg-purple-500/5"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedAmenities.includes(amenity)}
                                        onChange={() => handleAmenityChange(amenity)}
                                        className="h-4 w-4 accent-purple-600"
                                    />
                                    <span>{amenity}</span>
                                </label>
                            ))}
                        </div>

                        <p className="text-xs text-purple-500">
                            {selectedAmenities.length} amenities selected
                        </p>
                    </div>

                    {/* Detailed Overview */}
                    <div className="space-y-2">
                        <Label htmlFor="overview">
                            Detailed Studio Overview *
                        </Label>
                        <Textarea
                            id="overview"
                            name="overview"
                            defaultValue={studio.overview}
                            placeholder="Describe your studio, its atmosphere, equipment, facilities, and what makes it perfect for creators..."
                            rows={8}
                            className="h-32"
                            required
                        />
                    </div>

                    {/* Owner Information */}
                    <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-5">
                        <div>
                            <h3 className="font-semibold">
                                Owner Information
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Your account information is attached to this listing and cannot be changed here.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="ownerName">Owner Name</Label>
                            <Input
                                disabled
                                id="ownerName"
                                value={session.user.name || ""}
                                readOnly
                                className="bg-muted text-foreground"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="ownerEmail">Owner Email</Label>
                            <Input
                                disabled
                                id="ownerEmail"
                                type="email"
                                value={session.user.email || ""}
                                readOnly
                                className="bg-muted text-foreground"
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row">
                        <Button
                            type="submit"
                            disabled={updating}
                            className="bg-purple-600 text-white hover:bg-purple-700 sm:w-auto"
                        >
                            <Save size={17} className="mr-2" />
                            {updating ? "Saving Changes..." : "Save Changes"}
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            disabled={updating}
                            onClick={() => router.push("/my-listings")}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

export default EditStudioForm;
