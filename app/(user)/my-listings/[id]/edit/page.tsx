import React, { Suspense } from "react";
import EditStudioForm from "@/components/studios/EditStudioForm";

function EditStudioPage() {
    return (
        <div className="mx-auto max-w-5xl px-4 py-12">
            <Suspense>
                <EditStudioForm />
            </Suspense>
        </div>
    );
}

export default EditStudioPage;