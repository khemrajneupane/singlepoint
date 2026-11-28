import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import type { FormEvent } from "react";
import { company, partnership } from "./Content";

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(
      `Website enquiry from ${name || "a visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Box component="section" id="contact" className="bg-birch">
      <Box className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <Box>
          <Box
            component="p"
            className="mb-3 font-display text-lg font-bold text-fjord"
          >
            The partnership
          </Box>
          <Box
            component="h2"
            className="mb-4 max-w-2xl font-display text-4xl leading-tight font-bold text-fjord"
          >
            {partnership.title}
          </Box>
          <Box component="p" className="m-0 max-w-2xl text-lg">
            {partnership.intro}
          </Box>
        </Box>
        <Paper
          component="form"
          variant="outlined"
          elevation={0}
          className="grid gap-4 rounded-md border-fjord/15 bg-white/45 p-5 sm:p-6"
          sx={{
            display: "grid",
            gap: 2,
            padding: { xs: 2.5, sm: 3 },
            borderColor: "rgba(20, 48, 74, 0.15)",
            backgroundColor: "rgba(255, 255, 255, 0.45)",
          }}
          onSubmit={handleSubmit}
        >
          <Box className="grid gap-4 sm:grid-cols-2">
            <TextField
              name="name"
              label="Name"
              type="text"
              required
              autoComplete="name"
              fullWidth
            />
            <TextField
              name="email"
              label="Email"
              type="email"
              required
              autoComplete="email"
              fullWidth
            />
          </Box>
          <TextField
            name="message"
            label="Message"
            required
            multiline
            minRows={4}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            className="min-h-11"
          >
            Send message
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}
