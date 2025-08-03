// src/components/servicesData.js
import {
  HomeIcon,                  // existe em v2 outline
  ClipboardDocumentIcon,     // existe em v2 outline
  GlobeAmericasIcon          // existe em v2 outline
} from '@heroicons/react/24/outline';

export const servicesData = [
  { id: 1, icon: <HomeIcon className="h-8 w-8 text-blue-600" /> },
  { id: 2, icon: <ClipboardDocumentIcon className="h-8 w-8 text-blue-600" /> },
  { id: 3, icon: <GlobeAmericasIcon className="h-8 w-8 text-blue-600" /> }
];
