function calculateBatch18582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 593) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 976) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7203) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1594) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7621 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6580) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4503 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9534) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7065) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1032) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4747) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4418) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 701) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6444) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3215 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9686) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 225) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7248) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5331) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2074 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2837) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 708) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9527 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7598) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1225) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1976) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3275) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2482) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 685 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2716 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9119 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5190) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4817) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2816) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3395) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1066) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 517) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9748) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3982) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 313) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 632) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4523) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4738) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4269) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6844) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8383 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5078 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9889) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2832) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7539) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4234) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6453) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6964) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9783) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1838) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5049) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3240) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5211 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2658) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 45 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6668 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1247) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3606) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2065) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8048) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5731) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 490) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5381) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5428 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3399) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1870) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1241) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 248) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8875) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8690) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5069) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8572) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8111) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8550) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7041) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9328) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7747) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8266) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9205) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 84) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1495) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3198) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5305) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4600) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5851 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2530) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3085) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1180) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3295) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7478) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3473) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3232) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2451) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4746) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6037) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1188) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2679) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3406) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8713) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1656) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 555) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7650) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 45) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5276) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8543 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 502) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6353) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2752) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 483) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7546) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3013) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2596) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8919 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3998) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6217) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6408) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8763) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8386) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3965) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4796) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2191) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1142) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3601) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 192 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6131) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6650) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3445 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4388 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7415 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1262 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9481) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9064 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5707 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9170) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2333) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4044) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6447) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5558 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5921 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9792 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 19) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7978) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2341 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3044 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7879) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3614 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5305) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9560) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1723) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 802) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6557 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9500) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 79) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9638) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7729) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1424) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9091 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1546) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 37) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4884) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 631 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5166) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7369) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7480) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1163) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5090) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2077) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3516 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5695 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3638) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2673 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5104) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 371) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6106) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 421 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8948 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3063 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5774) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9049 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5752) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6971) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1122) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8221 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1532) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7023) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2230) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2673) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7392 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5283) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5418 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5381) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5028) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5031) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1902 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3273) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9752) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9851 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 722) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8317) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5772) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3487) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 774) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4257) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8608 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9891 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8298) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7621) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1140) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8023) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6670) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1817) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1816) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3659 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3090) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6029) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5164) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 191) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5366 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8673) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9232) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1107) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6778) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9701) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6964) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8663 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 718) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 569) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4936) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9979) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1074) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4397) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9036) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8719 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3702) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1745) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9008 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1267) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8858 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4965) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2132) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2471 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9550) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2345) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8088) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 811) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3922 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8653) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8924) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 79) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2422) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9393) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1456) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7299) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9370) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3877) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 740) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9255) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2510) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7817) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1816 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3147) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 34) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7965) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 380) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3615) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7974) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 449 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7568) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4227 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7322) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6837) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5044) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 391) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4718) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4553) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2744) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8955) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2418) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3661) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4780) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8879) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4774) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1921) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8432) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6227) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2170) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4037) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 788) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 695) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 638) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7945) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 792) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4347) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4962) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5565 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5724) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 207 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9846) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3697) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6224) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5539) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1162) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 165) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 84) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6519) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9534) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9433 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7464) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8491) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1666) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2925) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6252) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2111) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4502) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7585) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3312 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5411) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7498) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1557) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6740) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 327 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8222) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 953) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3880) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9259) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2914) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 749) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7132) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8447) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3574) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8241) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4880 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9011) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3082 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4421) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9956 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5271) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6526) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7753) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3656) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1323) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 930 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5325 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4892) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7807) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9798) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 321) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7216) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8595) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2090) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1173) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3428) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5175) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2734) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4729 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2824) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1547 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7122) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5965) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 108) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8095) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4934) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5073) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9520) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5491) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8314) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 549) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9860) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1815) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7166 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2761) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4344) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7339) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1058) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3229) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9212 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3807) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2262) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5601) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6528) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4675) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6026) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7461) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2772) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7607) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4110) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4233) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6392) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8267) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5106) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7965) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1708 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1423) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 406) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7793) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1392) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 163) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2730) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1221) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 196 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 183) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8094 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4777) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9576) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7115) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9890) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4125 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1164) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5871) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6902 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 433) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8304) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4179) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4618 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3765) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9188) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9671) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6638) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4201) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6856) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9867 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7858) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7805) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2428 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8623) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4470) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6945) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7008 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5251) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2026) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 581 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5748) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8679 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3006 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9305) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6424) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9211) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6034) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3581) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3436) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2271 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2134) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1729) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5680) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7379) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3002) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7861 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7700) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9575) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4366) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6441) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1624 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 187) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6066) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5437) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1612 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5103) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 422) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1089) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8960 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2723) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5242) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2613) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1908 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1767) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9950 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8921 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8168) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 987 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7794) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4989) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5676) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3791) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9782) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6049 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1648) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6179) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2362) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8997 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9604 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4391) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8398) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 649) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7016) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5643 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6594) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7821) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7452 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3375 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4966) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4913) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7808 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3475) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1242 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9253) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3860) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2775) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9438) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 569) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7816) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7787) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6946 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9821) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 972) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9135) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9670) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7969) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5280) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2227 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8298) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 853) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2212 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4647) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5006) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8185) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9080) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1451) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5186) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8109) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1580) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6575) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2806) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1937) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2080) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 851) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6826 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3093) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3876) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1191) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6334) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4489) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8104) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5643 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2258) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4669) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5852) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4111) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5846 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5489) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3616) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4211) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2458) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 469 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9924) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7847) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6702) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8297) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 72) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6219 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4578) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1869) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7180) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7647) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2870) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6401 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 976) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2531) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4026) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4677) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9428) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 775) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 670 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9881) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5272) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1275) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1378) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9613 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8396) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7855) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2246) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 849) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1664) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5155) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3610 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8245 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6932 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4951) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3870) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4601) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4680) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8427) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 978 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8157) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8172) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4751) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3974) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8673) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4368) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5939) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 106) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4389) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3188) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8743) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6830) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1129) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7992) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4795) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 834) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4445) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 124) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1199) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9734) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8897) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5104 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5123) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3866) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4421) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2628) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1191) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1246) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 489) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9208 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 763 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7586) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3037) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7324 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3967 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6454) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7953 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7392) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7427) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 266) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1381) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2212) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6583) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3550) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9689 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6552) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4299) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8738) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5149 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4108) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3711 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9062) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8721) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7584) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1219) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5162) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7189) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8900) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2551) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6030 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4537) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1576 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3899) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6482) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4173) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1660 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5775 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1350) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4161) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8560 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1203 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4938 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7349 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6868 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1943) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9326) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9497) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8264 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6683) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2082) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4717) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4156) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6655 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7910) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5537 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8832) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7587 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7370) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8101) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4724) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4695) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7070) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5097) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2136) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1083) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5922 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 829 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6236 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3983) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3110 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6049) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4352) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2291) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7082) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9237 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9204) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8631 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 526) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6969) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2056) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1419) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4850 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7741) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8332) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6511) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3846) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9873) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8432) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2707) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8298) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1253) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4276) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1335 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2974) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2185) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4744) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2475 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1154) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9277) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7660 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9503) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2294 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 385) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4624) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8979) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 298) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7349) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6468) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4727) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7054) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2889 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1176) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6779) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7202) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 413) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8140) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3087) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8662) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6497) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2048) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2099) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8282 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8693) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9636) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 455 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7518) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9113) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8392 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2699) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6306) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4685 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8684) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3871) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7462) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 881) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9088) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3075) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 714) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4533) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8404) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1767) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9390 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 521) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5896 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6315) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8178) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5933) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8524) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 591 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2150 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3601) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 608) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8323 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2890 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3125) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1860) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8903) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6126) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5449) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8280) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3291) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4386) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3821) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8204) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5727) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5990) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3857) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8944 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8835) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9690) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1589) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9956) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8263) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9662 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8313) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 808) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9675) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3810) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 989) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8684) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1151) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7510 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2801) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1120) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8275) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8330) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5205) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5316) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5095 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1278) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4057) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9336 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8363) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2690) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 461 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1260 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1631 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3254) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9873) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7952) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4851) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9226) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9973) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3156) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3479 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7054) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6377) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2120) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4491) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3602) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7389) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8556) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6703 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1350) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1841) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5856 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1299) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3338) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5429) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4164) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8199) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7918) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6761 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 808) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2715) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7394) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7277 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4444 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 655) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3446 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2913) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 544) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19432(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9459) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19433(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8442) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19434(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6389) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19435(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2532) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19436(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5543) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19437(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5918 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19438(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19439(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3064) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19440(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1787) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19441(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4050) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19442(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5021) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19443(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2332) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19444(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9807) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19445(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3686 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19446(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1889 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19447(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2352) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19448(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5667 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19449(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1882) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19450(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3061) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19451(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9652) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19452(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7063) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19453(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 750) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19454(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5977 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19455(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3560) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19456(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7243) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19457(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 850) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19458(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8541) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19459(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5084) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19460(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9791 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19461(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8758 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19462(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4977 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19463(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9120 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19464(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2627) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19465(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2506) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19466(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8197 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19467(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7812) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19468(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9559 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19469(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9550) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19470(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6985) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19471(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1192) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19472(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5979) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19473(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7826) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19474(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1597) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19475(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9532) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19476(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2831) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19477(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 646) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19478(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 241) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19479(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4224) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19480(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9395) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19481(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3162) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19482(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9909) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19483(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8228) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19484(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5879) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19485(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6126) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19486(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3081) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19487(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5480 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19488(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 827) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19489(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5106) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19490(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5533) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19491(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4764) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19492(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 431 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19493(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 198) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19494(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5009) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19495(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9456) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19496(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4067) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19497(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6410) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19498(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8005) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19499(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1220) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19500(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1383) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19501(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1822) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19502(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6745) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19503(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8376) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19504(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4059) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19505(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1890 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19506(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5613 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19507(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9340) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19508(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 655) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19509(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9062) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19510(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 321 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19511(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3056 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19512(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 243) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19513(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4314) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19514(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 325) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19515(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1540) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19516(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3927) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19517(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5566) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19518(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7337) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19519(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6072) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19520(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8443) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19521(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8386) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19522(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1133) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19523(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5804) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19524(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9999 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19525(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4070 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19526(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7265) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19527(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5296 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19528(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7827) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19529(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 378) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19530(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3669) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19531(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2068) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19532(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1143 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19533(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2846 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19534(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9321) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19535(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 808) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19536(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7227) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19537(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2082) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19538(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5277) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19539(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1676) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19540(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6079) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19541(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6470) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19542(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4385 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19543(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1104) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19544(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4899) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19545(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 410) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19546(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7429) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19547(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5620) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19548(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5831) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19549(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4942) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19550(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7785) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19551(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4568) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19552(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7643 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19553(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7794) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19554(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9821) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19555(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9372) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19556(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 319 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19557(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5494) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19558(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4833 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19559(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8352) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19560(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4995) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19561(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2570) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19562(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9109) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19563(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2164 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19564(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5127) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19565(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5198) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19566(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3705) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19567(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9000) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19568(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1963 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19569(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5826) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19570(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4989) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19571(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2604) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19572(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1711) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19573(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6518) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19574(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19575(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3184) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2499) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3642) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1477) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9812) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3191) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7182) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3241) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9112 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7483) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4722 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7677) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5484) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8431 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8406) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9633) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1008) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6403) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6378) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2677) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3924) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5783 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3918) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2185) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7784) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 27 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9426) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1565 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9740) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 783 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8966) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6273) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5600) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3811 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2250) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3381) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2436 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1063) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7678) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6889) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4872) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2299) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9442) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2381) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 300 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1999) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6630) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1601) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3616) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1811) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7722) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4197) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1444) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2535) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8398) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3305 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6312) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4683) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3474) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5309) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1436) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8223 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4278) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1137) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1808 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2051) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4298) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 117) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2420 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6071 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6174) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9801) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1336) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7115 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1106) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8621) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6124 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5791 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8214 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9505) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9904) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6131) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8570) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3333) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4020) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5559) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5086) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6201) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3464) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4475 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7442) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 829 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7596 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7695) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 918) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7841) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1344) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4771) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5786) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3093) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8484) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6407) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4878) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 121 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5016) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3051) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5858) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2685) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4108) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9791 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6502) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8241) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1568 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3203) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2602) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7701) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6148) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9303) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2894) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9785) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4328 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1339) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9682) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9741) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4268 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4559) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8870) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3873) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7120) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1155) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5242) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9781) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1844) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3719) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 350) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5769 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1336) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9211) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6018) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2461) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8844) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9199) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9062) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6129) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5568) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9315) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9546) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5573) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2116 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4375) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2382 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1929 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1016) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 603) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2834) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5261) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6348) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4799) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8822) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4737 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9200) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2835) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1834) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 197) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6212) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1223 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8910) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1737) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8152 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8091) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5490) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4733 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3772) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1727) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6054) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7617) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2240) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2387) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8954) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 469) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8708) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7543) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1982) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3801 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5368) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5579 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5714) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6797) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2172) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6911) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2166 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 177) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1840 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3075) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7258 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 421 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5092) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3703) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6638) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3609) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6824) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 171) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4354) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8701) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3884 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3007) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3750) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 577) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5296) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 83 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3722) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1157) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9796) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5255 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9070) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3641) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5432) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 267) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4130) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3469) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8924) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1903) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9110 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2545) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9152 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4883) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8442 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3669) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4484) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2103) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3966) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3225) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3848 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2027) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5090) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1645) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2204) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5775) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4534) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1713) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8304) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4403 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3866) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2469) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2564) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9303) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3486) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1353) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4392) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7467 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 66 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8701 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9932) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5999) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2454) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1137) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5920) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8307 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2954 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9221 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5588) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3527) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6494) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3017) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7336) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 923 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8242) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8669) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6012) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3391) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1494) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8449) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6320) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4387) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7338) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9077) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3172 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8455) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4830) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7433) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6232 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9851) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9794) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6701) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4668) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7935 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1926) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5969) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 304 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7731) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8186) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8901) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9396) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9351) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8766) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9785 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4312) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6699) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4050 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1069 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8732) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9023) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3830) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7041) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1552) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3411 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2730) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6309) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1092) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7639) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9758) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9449) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5480) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1595) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5762 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9501) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6860) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4367) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2550) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7777) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5728) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1875) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9466 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5189) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3988 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4407 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 494) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5513 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4232) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6107) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1634 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9037) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9932) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1055) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1446) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7169) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2288 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7299) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1162) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7445) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 180) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6055) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9278) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9337) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4760) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2155) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2002) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2621) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5564) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9055) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 54) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8833) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8992) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9203) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 58) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5813) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 756) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7799 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1150) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9257) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5464) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3067) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3586) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9773) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2620 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 383) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4950) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1937) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 192 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3507) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8986 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8309) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9492) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 951) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9566) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9625) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4536) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4379) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9538) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5885) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6796) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6383 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1686) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4833) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2160) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5219 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5754) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6453) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2772) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4791) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9150 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9849) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 696) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3003) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4898) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2077) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1356 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3119) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6470) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5985) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6784) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3827) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7786 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3493) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 580) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9255) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1150) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4505 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1480) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7211) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 162 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 717) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7308) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3247) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2694) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4897) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 672) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9763) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 282) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3445) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1012) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2215 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 782) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3193) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5048 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6619 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1330) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9053) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4140 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 591) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 726) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9265) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9664 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2499) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4378) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
