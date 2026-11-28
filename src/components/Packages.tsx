import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { company, packages } from "./Content";

export default function Packages() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent("Discuss a package")}`;

  return (
    <Box
      component="section"
      id={packages.id}
      className="bg-fjord py-20 text-birch"
    >
      <Box className="mx-auto max-w-6xl px-6">
        <Box
          component="h2"
          className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight"
        >
          {packages.title}
        </Box>
        <Box component="p" className="mb-12 max-w-xl text-lg text-birch/80">
          {packages.intro}
        </Box>

        <Box className="grid gap-5 lg:grid-cols-3">
          {packages.items.map((item) => (
            <Card
              component="article"
              key={item.name}
              variant="outlined"
              elevation={0}
              className={`flex flex-col border p-6 ${
                item.featured
                  ? "border-lingon bg-birch text-fjord"
                  : "border-birch/25 bg-fjord text-birch"
              }`}
              sx={{
                display: "flex",
                padding: 3,
                borderColor: item.featured
                  ? "#b3263e"
                  : "rgba(238, 241, 236, 0.25)",
                backgroundColor: item.featured ? "#eef1ec" : "#14304a",
                color: item.featured ? "#14304a" : "#eef1ec",
                borderRadius: 1,
              }}
            >
              <Box className="flex h-full flex-col">
                <Box
                  component="p"
                  className={`mb-5 text-sm font-semibold tracking-[0.16em] ${item.featured ? "text-lingon" : "text-birch/70"}`}
                >
                  {item.name}
                </Box>
                <Box
                  component="h3"
                  className="mb-5 font-display text-2xl font-bold"
                >
                  {item.tagline}
                </Box>
                <Box
                  component="p"
                  className="m-0 font-display text-3xl font-bold"
                >
                  {item.price}
                </Box>
                <Box
                  component="p"
                  className={`mt-1 text-sm ${item.featured ? "text-ink/70" : "text-birch/70"}`}
                >
                  {item.detail}
                </Box>
                <Box
                  component="p"
                  className="mt-5 border-t border-current/15 pt-5 text-sm font-medium"
                >
                  {item.audience}
                </Box>
                <Box
                  component="ul"
                  className="mb-8 mt-4 flex-1 space-y-2 pl-5 text-sm"
                >
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </Box>
                <Button
                  component="a"
                  href={mailto}
                  variant="contained"
                  color={item.featured ? "secondary" : "primary"}
                >
                  Discuss this package
                </Button>
              </Box>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
