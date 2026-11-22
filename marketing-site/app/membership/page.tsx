import Button from "../../components/Button";

export const metadata = {
  title: "Membership — Skwirls Ventures",
  description: "Behind-the-scenes membership is coming soon.",
};

export default function Membership() {
  return (
    <div className="mx-auto max-w-2xl py-10 text-center animate-fade-in">
      <span className="tag border-ember/40 text-ember">Coming soon</span>
      <h1 className="h1 mt-5">Join the Climb</h1>
      <p className="lead mx-auto mt-5">
        I’m planning a membership with behind-the-scenes access to the tools, systems and ideas I
        use, from AI workflows to creative projects. It isn’t open yet.
      </p>
      <p className="mx-auto mt-4 max-w-xl text-neutral-400">
        Until it is, the journal is where I share what I’m building, and the Discord is where the
        community hangs out.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/blog" variant="creative" className="font-semibold">Read the journal</Button>
        <Button href="https://discord.gg/invite/dRQpBjWZ3W" target="_blank" rel="noopener noreferrer" variant="outline">
          Join the Discord
        </Button>
      </div>
    </div>
  );
}
