
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, X, Upload } from "lucide-react";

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

function AddStudioForm() {
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    const [loading, setLoading] = useState(false);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewImage, setPreviewImage] = useState("");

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

        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
        event.target.value = "";
    };

    const removeImage = () => {
        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(null);
        setPreviewImage("");
    };

    const handleAmenityChange = (amenity: string) => {
        setSelectedAmenities((previous) =>
            previous.includes(amenity)
                ? previous.filter((item) => item !== amenity)
                : [...previous, amenity]
        );
    };

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const studioData = {
            title: formData.get("title"),
            category: formData.get("category"),
            hourlyRate: Number(formData.get("hourlyRate")),
            securityDeposit: Number(formData.get("securityDeposit")),
            maxCapacity: Number(formData.get("maxCapacity")),
            location: formData.get("location"),
            address: formData.get("address"),
            imageUrl: selectedImage,
            amenities: selectedAmenities,
            overview: formData.get("overview"),
            owner: {
                name: session?.user?.name,
                email: session?.user?.email,
                ownerId: session?.user?.id,
            },
        };

        // Studio Image Upload to ImageBB \\
        if (selectedImage) {
            const formData = new FormData();
            formData.append("image", selectedImage);

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Image upload failed");
            }

            studioData.imageUrl = data.imageUrl;
        }

        const token = await getClientToken();

        try {
            setLoading(true);

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(studioData),
            });

            if (res.ok) {
                toast.success("Studio information submitted!");

                form.reset();
                setSelectedImage(null);
                setPreviewImage("");
                setSelectedAmenities([]);

                router.push("/my-listings");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);

        }
    }

    return (
        <Card className="overflow-hidden border-border bg-card shadow-lg shadow-purple-500/5">
            <CardHeader className="border-b border-border px-6 py-6 sm:px-8">
                <CardTitle className="text-xl font-bold">
                    Studio Information
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Fill in the details below to list your creative space.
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
                            defaultValue=""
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
                                Upload one attractive image of your studio.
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
                            <Label htmlFor="hourlyRate">Hourly Rate (৳) *</Label>
                            <Input
                                id="hourlyRate"
                                name="hourlyRate"
                                type="number"
                                min="1"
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
                                placeholder="e.g. 10000"
                                required
                            />
                        </div>
                    </div>

                    {/* Capacity */}
                    <div className="space-y-2">
                        <Label htmlFor="maxCapacity">Maximum Capacity *</Label>
                        <Input
                            id="maxCapacity"
                            name="maxCapacity"
                            type="number"
                            min="1"
                            placeholder="e.g. 15 people"
                            required
                        />
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <Label htmlFor="location">City / Location *</Label>
                        <Input
                            id="location"
                            name="location"
                            placeholder="e.g. Dhaka, Bangladesh"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address">Full Address *</Label>
                        <Input
                            id="address"
                            name="address"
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
                        <Label htmlFor="overview">Detailed Studio Overview *</Label>
                        <Textarea
                            id="overview"
                            name="overview"
                            placeholder="Describe your studio, its atmosphere, equipment, facilities, and what makes it perfect for creators..."
                            rows={8}
                            className="h-32"
                            required
                        />
                    </div>

                    {/* Owner Information */}
                    <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-5">
                        <div>
                            <h3 className="font-semibold">Owner Information</h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Your account information is automatically attached to this listing.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="ownerName">Owner Name</Label>
                            <Input
                                disabled
                                id="ownerName"
                                value={isPending ? "Loading..." : session?.user?.name || ""}
                                readOnly
                                className="bg-muted text-foreground "
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="ownerEmail">Owner Email</Label>
                            <Input
                                disabled
                                id="ownerEmail"
                                type="email"
                                value={isPending ? "Loading..." : session?.user?.email || ""}
                                readOnly
                                className="bg-muted text-foreground"
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="border-t border-border pt-6">
                        <Button
                            type="submit"
                            disabled={loading || isPending || !session?.user}
                            className="w-full bg-purple-600 text-white hover:bg-purple-700 sm:w-auto cursor-pointer"
                        >
                            <Plus size={17} className="mr-2" />
                            {loading ? "Submitting..." : "Add Studio"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

export default AddStudioForm;
