import { FileUp, BrainCircuit, Mail } from 'lucide-react';

function Features() {
  const items = [
    {
      icon: FileUp,
      title: 'Upload 3 tailored resumes',
      description:
        'One for Analytics Engineer, one for Applied Data Scientist, one for Data Engineer — all scored against every job.'
    },
    {
      icon: BrainCircuit,
      title: 'Claude-powered matching',
      description:
        'Each job is scored 1–10 based on your skills, projects, and target roles, with transparent reasoning and skills overlap.'
    },
    {
      icon: Mail,
      title: 'Inbox-ready digests',
      description:
        'Ranked jobs with apply links, visa-friendly tags, and match tiers — delivered every 12 hours so you never miss a posting.'
    }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="glass-panel rounded-2xl p-4 flex flex-col gap-3"
        >
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-electric/20 text-electric">
            <item.icon className="h-4 w-4" />
          </div>
          <h3 className="font-heading text-sm font-semibold text-slate-50">
            {item.title}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </section>
  );
}

export default Features;

