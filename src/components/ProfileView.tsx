import { Code2, Database, Map } from "lucide-react";

const GITHUB_URL = "https://github.com/qntrng94/toilet-finder";

export function ProfileView() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/50 text-center">
        <div className="text-4xl mb-2">🚽</div>
        <h3 className="font-bold text-gray-800 text-lg">Save Room</h3>
        <p className="text-xs text-gray-500 mt-0.5">
          Öffentliche Toiletten finden – schnell und ohne Anmeldung
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 divide-y divide-gray-50 overflow-hidden text-sm text-gray-700">
        <div className="px-4 py-3.5 flex items-start gap-3">
          <Map className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
          <p>
            Kartendaten &copy; OpenStreetMap-Mitwirkende. Toiletten stammen aus
            OpenStreetMap und von Nutzern gemeldeten Einträgen.
          </p>
        </div>

        <div className="px-4 py-3.5 flex items-start gap-3">
          <Database className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
          <p>
            Neue Einträge werden erst nach Prüfung sichtbar. Störungsmeldungen
            verschwinden automatisch nach 12 Stunden.
          </p>
        </div>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3.5 flex items-center gap-3 font-medium hover:bg-gray-50 transition"
        >
          <Code2 className="w-4 h-4 text-gray-400" />
          Quellcode auf GitHub
        </a>
      </div>
    </div>
  );
}
