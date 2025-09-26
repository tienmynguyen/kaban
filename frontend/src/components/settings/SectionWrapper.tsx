'use client';

type Props = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export default function SectionWrapper({ title, description, children }: Props) {
  return (
    <section className="border rounded-2xl p-6 shadow-sm bg-white space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && <p className="text-sm text-gray-600">{description}</p>}
      </div>
      {children}
    </section>
  );
}
