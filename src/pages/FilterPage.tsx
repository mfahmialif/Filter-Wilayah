import { useSearchParams, Link, useLoaderData } from "react-router-dom";

interface Province {
  id: number;
  name: string;
}

interface Regency {
  id: number;
  province_id: number;
  name: string;
}

interface District {
  id: number;
  regency_id: number;
  name: string;
}

interface RegionData {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
}

export async function filterLoader() {
  const res = await fetch("/data/indonesia_regions.json");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: RegionData = await res.json();
  return data;
}

const ProvinceIcon = () => (
  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

const RegencyIcon = () => (
  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="6" height="16" />
    <line x1="4" y1="9" x2="6" y2="9" />
    <line x1="4" y1="12" x2="6" y2="12" />
    <line x1="4" y1="15" x2="6" y2="15" />
    <rect x="9" y="2" width="6" height="20" />
    <line x1="11" y1="5" x2="13" y2="5" />
    <line x1="11" y1="8" x2="13" y2="8" />
    <line x1="11" y1="11" x2="13" y2="11" />
    <line x1="11" y1="14" x2="13" y2="14" />
    <rect x="16" y="10" width="6" height="12" />
    <line x1="18" y1="13" x2="20" y2="13" />
    <line x1="18" y1="16" x2="20" y2="16" />
    <line x1="1" y1="22" x2="23" y2="22" />
  </svg>
);

const DistrictIcon = () => (
  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21c-4-4-7-7.5-7-11a7 7 0 1 1 14 0c0 3.5-3 7-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const ChevronDown = () => (
  <svg className="w-4 h-4 text-gray-400 pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
  </svg>
);

const ArrowDown = () => (
  <svg className="w-5 h-5 text-gray-300 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

const ResetIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    <line x1="4" y1="21" x2="20" y2="5" />
  </svg>
);

const BreadcrumbChevron = () => (
  <svg className="w-3.5 h-3.5 text-gray-400 mx-1 shrink-0" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
  </svg>
);

function SelectField({
  label,
  name,
  icon,
  value,
  onChange,
  disabled,
  placeholder,
  options,
}: {
  label: string;
  name: string;
  icon: React.ReactNode;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  placeholder: string;
  options: { id: number; name: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="
            w-full appearance-none rounded-lg border border-gray-200 bg-slate-50
            py-2.5 pl-9 pr-9 text-sm text-slate-800 font-medium
            transition-all duration-150
            hover:border-gray-300
            focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none
            disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
          "
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2">
          <ChevronDown />
        </span>
      </div>
    </div>
  );
}

export default function FilterPage() {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();

  const { provinces, regencies, districts } = data;

  const selectedProvince = searchParams.get("province") || "";
  const selectedRegency = searchParams.get("regency") || "";
  const selectedDistrict = searchParams.get("district") || "";

  const filteredRegencies = selectedProvince
    ? regencies.filter((r) => String(r.province_id) === selectedProvince)
    : [];

  const filteredDistricts = selectedRegency
    ? districts.filter((d) => String(d.regency_id) === selectedRegency)
    : [];

  const currentProvince = provinces.find((p) => String(p.id) === selectedProvince);
  const currentRegency = regencies.find((r) => String(r.id) === selectedRegency);
  const currentDistrict = districts.find((d) => String(d.id) === selectedDistrict);

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params: Record<string, string> = {};
    if (e.target.value) params.province = e.target.value;
    setSearchParams(params);
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params: Record<string, string> = {};
    if (selectedProvince) params.province = selectedProvince;
    if (e.target.value) params.regency = e.target.value;
    setSearchParams(params);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params: Record<string, string> = {};
    if (selectedProvince) params.province = selectedProvince;
    if (selectedRegency) params.regency = selectedRegency;
    if (e.target.value) params.district = e.target.value;
    setSearchParams(params);
  };

  const handleReset = () => setSearchParams({});

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      <input type="checkbox" id="sidebar-toggle" className="hidden peer" />

      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-slate-800 tracking-tight">Frontend Assessment</span>
        </div>
        <label
          htmlFor="sidebar-toggle"
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 peer-checked:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </label>
      </div>

      <label
        htmlFor="sidebar-toggle"
        className="hidden peer-checked:block md:hidden! fixed inset-0 bg-black/30 z-40 cursor-default"
      />

      <aside className="
        fixed md:static inset-y-0 left-0 z-50
        w-72 border-r border-slate-200 bg-slate-50
        transform transition-transform duration-200 ease-in-out
        -translate-x-full peer-checked:translate-x-0
        md:translate-x-0
      ">
        <div className="px-5 py-5 flex items-center gap-2.5">
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-slate-800 tracking-tight">Frontend Assessment</span>
        </div>

        <div className="p-5 space-y-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-sky-600">
            Filter Wilayah
          </p>

          <SelectField
            label="Provinsi"
            name="province"
            icon={<ProvinceIcon />}
            value={selectedProvince}
            onChange={handleProvinceChange}
            placeholder="Pilih Provinsi"
            options={provinces}
          />

          <SelectField
            label="Kota/Kabupaten"
            name="regency"
            icon={<RegencyIcon />}
            value={selectedRegency}
            onChange={handleRegencyChange}
            disabled={!selectedProvince}
            placeholder="Pilih Kota/Kabupaten"
            options={filteredRegencies}
          />

          <SelectField
            label="Kecamatan"
            name="district"
            icon={<DistrictIcon />}
            value={selectedDistrict}
            onChange={handleDistrictChange}
            disabled={!selectedRegency}
            placeholder="Pilih Kecamatan"
            options={filteredDistricts}
          />

          <button
            onClick={handleReset}
            className="
              w-full flex items-center justify-center gap-2
              rounded-full border border-gray-200 bg-white
              py-2.5 text-sm font-medium text-slate-800
              transition-all duration-150
              hover:bg-gray-50 hover:border-sky-500
              active:scale-[0.98]
            "
          >
            <ResetIcon />
            RESET
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-h-0">
        <nav className="breadcrumb px-4 md:px-8 py-3 md:py-4 border-b border-gray-200 bg-white overflow-x-auto">
          <ol className="flex items-center text-sm whitespace-nowrap">
            <li>
              <Link to="/" className="text-gray-400 hover:text-slate-800 transition-colors">
                Indonesia
              </Link>
            </li>
            {currentProvince && (
              <>
                <li><BreadcrumbChevron /></li>
                <li className={!currentRegency ? "text-slate-800 font-semibold" : "text-gray-400"}>
                  {currentProvince.name}
                </li>
              </>
            )}
            {currentRegency && (
              <>
                <li><BreadcrumbChevron /></li>
                <li className={!currentDistrict ? "text-slate-800 font-semibold" : "text-gray-400"}>
                  {currentRegency.name}
                </li>
              </>
            )}
            {currentDistrict && (
              <>
                <li><BreadcrumbChevron /></li>
                <li className="text-slate-800 font-semibold">
                  {currentDistrict.name}
                </li>
              </>
            )}
          </ol>
        </nav>

        <div className="flex-1 flex items-center justify-center p-6 md:p-10">
          {!currentProvince && !currentRegency && !currentDistrict ? (
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="10" r="3" />
                  <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7Z" />
                </svg>
              </div>
              <p className="text-slate-400 text-sm">Pilih wilayah dari sidebar untuk melihat detail</p>
            </div>
          ) : (
            <div className="text-center space-y-6">
              {currentProvince && (
                <div className="animate-[fadeInUp_0.4s_ease-out]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 mb-2">
                    Provinsi
                  </p>
                  <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 leading-tight">
                    {currentProvince.name}
                  </h1>
                </div>
              )}

              {currentProvince && currentRegency && (
                <div className="py-1 md:py-2">
                  <ArrowDown />
                </div>
              )}

              {currentRegency && (
                <div className="animate-[fadeInUp_0.5s_ease-out]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 mb-2">
                    Kota / Kabupaten
                  </p>
                  <h2 className="text-2xl md:text-4xl font-bold text-slate-800 leading-tight">
                    {currentRegency.name}
                  </h2>
                </div>
              )}

              {currentRegency && currentDistrict && (
                <div className="py-1 md:py-2">
                  <ArrowDown />
                </div>
              )}

              {currentDistrict && (
                <div className="animate-[fadeInUp_0.6s_ease-out]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 mb-2">
                    Kecamatan
                  </p>
                  <h3 className="text-xl md:text-3xl font-bold text-slate-800 leading-tight">
                    {currentDistrict.name}
                  </h3>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}