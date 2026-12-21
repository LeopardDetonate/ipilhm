// free signals: https://194-242-56-10.sslip.io/m/gh
import React from "react";

const Card = ({ className = "", as: Tag = "div", children, ...rest }) => (
  <Tag
    className={`min-w-0 rounded-lg border border-line bg-card ${className}`.trim()}
    {...rest}
  >
    {children}
  </Tag>
);

export default Card;
