import React from "react";
import { Typography } from "antd";

const { Title } = Typography;

export const CustomTypography = ({ title, size, ...props }) => {
  return (
    <Title level={size} {...props}>
      {title}
    </Title>
  );
};
