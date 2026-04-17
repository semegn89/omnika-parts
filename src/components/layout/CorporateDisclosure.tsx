import { COMPANY_OPERATING_NAME, REGISTERED_COMPANY } from "@/lib/company";

/**
 * Bilingual corporate identifiers (English / French) for Canada.
 */
export function CorporateDisclosure({
  className = "",
  includeOperatingNote = true,
}: {
  className?: string;
  /** When false, only bilingual name/address are shown (e.g. on About where context is above). */
  includeOperatingNote?: boolean;
}) {
  return (
    <div className={`text-xs leading-relaxed text-zinc-500 ${className}`}>
      <dl className="space-y-5">
        <div>
          <dt className="space-y-0.5 text-[11px] uppercase tracking-wider text-zinc-600">
            <span className="block">Corporate name</span>
            <span className="block font-normal normal-case tracking-normal text-zinc-500">
              Dénomination sociale
            </span>
          </dt>
          <dd className="mt-2 text-sm font-medium text-zinc-200">
            {REGISTERED_COMPANY.legalName}
          </dd>
        </div>
        <div>
          <dt className="space-y-0.5 text-[11px] uppercase tracking-wider text-zinc-600">
            <span className="block">Address of registered office</span>
            <span className="block font-normal normal-case tracking-normal text-zinc-500">
              Adresse du siège social
            </span>
          </dt>
          <dd className="mt-2 text-sm text-zinc-300">
            {REGISTERED_COMPANY.addressLine1}
            <br />
            {REGISTERED_COMPANY.addressLine2}
          </dd>
        </div>
      </dl>
      {includeOperatingNote ? (
        <p className="mt-5 text-[11px] text-zinc-600">
          The {COMPANY_OPERATING_NAME} website and related services are operated by{" "}
          {REGISTERED_COMPANY.legalName}, a corporation incorporated under the laws
          of Canada.
        </p>
      ) : null}
    </div>
  );
}
