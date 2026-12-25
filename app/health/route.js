export const dynamic = "force-dynamic";
export const GET = () => Response.json({
  roll_no: process.env.ROLL_NO || "unset",
  problem: "CloudWise - Service Model and Cost Advisor",
  commit: process.env.VERCEL_GIT_COMMIT_SHA || process.env.COMMIT_SHA || "unset",
});
