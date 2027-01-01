import Link from "next/link";
import { ArrowUpRight, Command, Search } from "lucide-react";

const groups = [
  { name: "General", description: "Everyday bot and server information.", commands: ["/ping", "/help", "/botinfo", "/serverinfo", "/avatar", "/invite"] },
  { name: "Moderation", description: "Tools for your server's moderation team.", commands: ["/ban", "/kick", "/timeout", "/warn", "/warnings"] },
  { name: "Automod", description: "Automated moderation tools.", commands: ["/automod"] },
  { name: "Utility", description: "Useful tools and community activities.", commands: ["/poll", "/giveaway", "/remind"] },
  { name: "Welcome & Logs", description: "Configure welcome, goodbye, and server logging.", commands: ["/welcome-setup", "/goodbye-setup", "/log-setup"] },
  { name: "Economy", description: "Community economy and progression.", commands: ["/balance", "/daily", "/work", "/leaderboard"] },
];
export const metadata = { title: "Commands — Veltrix", description: "Explore the available Veltrix Discord bot commands." };

export default function CommandsPage() {
  const total = groups.reduce((n, group) => n + group.commands.length, 0);
  return <main className="commands-page">
    <nav className="nav wrap">
      <Link className="brand" href="/"><span className="command-brand-mark"><Command size={22}/></span><span>veltrix<span className="brand-dot">.</span></span></Link>
      <div className="nav-links"><Link href="/">Home</Link><Link className="active-link" href="/commands">Commands</Link><Link href="/status">Status</Link></div>
      <Link className="nav-cta" href="/dashboard">Open Dashboard <ArrowUpRight size={16}/></Link>
    </nav>
    <section className="commands-hero wrap">
      <div className="eyebrow"><span className="pulse"/> COMMAND REFERENCE</div>
      <h1>Meet your new<br/><span>command center.</span></h1>
      <p>Everything Veltrix can do, organized in one place. Browse the available commands by category.</p>
      <div className="command-count"><Command size={16}/> {total} commands <span/> {groups.length} categories</div>
    </section>
    <section className="commands-content wrap">
      <div className="commands-heading"><div><span className="eyebrow">AVAILABLE COMMANDS</span><h2>All commands</h2></div><div className="command-search-note"><Search size={16}/> Browse by category</div></div>
      <div className="command-grid">{groups.map((group, i) => <article className="command-card" key={group.name}>
        <div className="command-card-top"><span className="command-index">{String(i+1).padStart(2,"0")}</span><span className="command-total">{group.commands.length} {group.commands.length === 1 ? "command" : "commands"}</span></div>
        <h3>{group.name}</h3><p>{group.description}</p>
        <div className="command-list">{group.commands.map(command => <code key={command}>{command}</code>)}</div>
      </article>)}</div>
      <div className="command-footnote"><span className="footnote-heart">♥</span><div><strong>Veltrix · Beyond Bots, Beyond Limits.</strong><small>Command availability may depend on server permissions and configuration.</small></div></div>
    </section>
    <footer className="footer wrap"><Link className="brand footer-brand" href="/"><span className="command-brand-mark small"><Command size={17}/></span><span>veltrix<span className="brand-dot">.</span></span></Link><span>© 2027 Veltrix. Made for communities.</span><div><Link href="/support">Support</Link><Link href="/status">Status</Link></div></footer>
  </main>;
}
