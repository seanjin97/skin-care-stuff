import { products } from '../routine';
import { mutedText, panel, sectionHeading } from '../ui/classes';

export function ProductLibrary() {
  return (
    <section className={panel}>
      <h2 className={sectionHeading}>Product library</h2>
      <div className="mt-2 divide-y divide-border">
        {products.map(([name, desc]) => (
          <details key={name} className="py-3">
            <summary className="cursor-pointer font-medium">{name}</summary>
            <p className={`mt-2 ${mutedText}`}>{desc}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
