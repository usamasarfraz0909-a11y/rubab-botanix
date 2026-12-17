import { Reveal } from './MotionPrimitives';

interface SoapUsageGuideProps {
  steps: string[];
  storageNote: string;
}

export function SoapUsageGuide({ steps, storageNote }: SoapUsageGuideProps) {
  return (
    <Reveal className="grid grid-cols-1 gap-8 border-t border-black/12 pt-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
          Daily Care
        </p>
        <h2 className="mt-2 font-editorial text-3xl font-medium text-black sm:text-4xl">
          Your everyday cleansing ritual
        </h2>
      </div>

      <div className="space-y-6 lg:col-span-8">
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex flex-col justify-between border border-black/12 bg-[#F3FADC]/45 p-6"
            >
              <span className="font-editorial text-3xl font-medium text-[#5B7A2C]">
                0{index + 1}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-black/85">{step}</p>
            </li>
          ))}
        </ol>

        <div className="border-l-2 border-[#7EA345] bg-[#F5F2E9] px-6 py-4">
          <p className="text-sm italic text-black/80">&ldquo;{storageNote}&rdquo;</p>
        </div>
      </div>
    </Reveal>
  );
}
