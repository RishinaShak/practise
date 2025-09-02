import React from "react";
import { Button } from "antd";

// Reusable Custom Button
const CustomButton = ({ label, style, ...props }) => {
    return (
        <Button 
            {...props}
            style={{
                borderRadius: "10px",
                fontWeight: 600,
                padding: "8px 20px",
                ...style,
            }}
        >
            {label}
        </Button>
    );
};

export default CustomButton;
