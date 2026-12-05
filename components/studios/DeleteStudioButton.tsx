
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { getClientToken } from "@/lib/clientToken";

interface DeleteStudioButtonProps {
    studioId: string;
    onDeleted?: (studioId: string) => void;
}

function DeleteStudioButton({
    studioId,
    onDeleted,
}: DeleteStudioButtonProps) {
    const router = useRouter();
    const { data: session } = authClient.useSession();

    const [showConfirmation, setShowConfirmation] = useState(false);
    const [deleting, setDeleting] = useState(false);

    async function handleDelete() {
        if (!session?.user?.email) {
            toast.error("Please log in to delete your studio.");
            return;
        }
        const token = await getClientToken();
        try {
            setDeleting(true);

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/studios/${studioId}`,
                {
                    method: "DELETE",
                    headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: session.user.email,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete studio.");
            }

            if (data.deletedCount > 0) {
                toast.success("Studio deleted successfully!");

                setShowConfirmation(false);
                onDeleted?.(studioId);
                router.refresh();
            }

        } catch (error) {
            console.error("Delete Studio Error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setDeleting(false);
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setShowConfirmation(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500/10 cursor-pointer"
            >
                <Trash2 size={16} />
                Delete
            </button>

            {showConfirmation && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                    onClick={() => {
                        if (!deleting) setShowConfirmation(false);
                    }}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        aria-describedby="delete-description"
                        className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                                <Trash2 size={21} />
                            </div>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setShowConfirmation(false)}
                                className="rounded-md p-2 text-muted-foreground transition hover:bg-muted"
                                aria-label="Close dialog"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <h2
                            id="delete-title"
                            className="mt-5 text-xl font-bold"
                        >
                            Delete Studio?
                        </h2>

                        <p
                            id="delete-description"
                            className="mt-2 text-sm leading-6 text-muted-foreground"
                        >
                            Are you sure you want to delete this studio?
                            This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setShowConfirmation(false)}
                                className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDelete}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {deleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default DeleteStudioButton;
