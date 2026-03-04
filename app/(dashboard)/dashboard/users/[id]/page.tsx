"use client";
// import { useParams } from "next/navigation";
// import React from "react";

// const UserDetails = () => {
//   const params = useParams();
//   return <div>UserDetails {params.id}</div>;
// };

// export default UserDetails;

//=== method 2 using dynamic route === //
"use client";
const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <div>UserDetails {id}</div>;
};

export default UserDetails;
