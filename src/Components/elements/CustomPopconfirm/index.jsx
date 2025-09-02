import React from "react";
import { message, Popconfirm } from "antd";

const ConfirmDelete = ({
    onConfirm,
    onCancel,
    linkText = "Delete",
    title = "Delete the task",
    description = "Are you sure to delete this task?",
}) => {
    
    const handleConfirm = (e) => {
        console.log("Confirmed:", e);
        message.success("Click on Yes");
        if (onConfirm) onConfirm(e);
    };

    const handleCancel = (e) => {
        console.log("Cancelled:", e);
        message.error("Click on No");
        if (onCancel) onCancel(e);
    };

    return (
        <Popconfirm
            title={title}
            description={description}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
            okText="Yes"
            cancelText="No"
        >
            <a style={{ color: "red" }}>{linkText}</a>
        </Popconfirm>
    );
};

export default ConfirmDelete;
