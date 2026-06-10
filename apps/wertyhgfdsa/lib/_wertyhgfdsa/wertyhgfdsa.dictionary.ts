
import { serviceDictionary } from "akanjs/dictionary";

import type { WertyhgfdsaEndpoint } from "./wertyhgfdsa.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<WertyhgfdsaEndpoint>((fn) => ({}))
  .translate({});
