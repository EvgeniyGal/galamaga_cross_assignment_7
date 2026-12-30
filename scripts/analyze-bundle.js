/**
 * Розбирає indexed source map Metro і рахує приблизний внесок кожного модуля в бандл.
 * source-map-explorer не вміє читати формат sections, тому аналіз робимо напряму.
 */
const fs = require('fs');
const path = require('path');
const {SourceMapConsumer} = require('source-map');

function estimateSizes(consumer) {
  const mappings = [];

  consumer.eachMapping(mapping => {
    mappings.push(mapping);
  });

  mappings.sort((a, b) => {
    if (a.generatedLine !== b.generatedLine) {
      return a.generatedLine - b.generatedLine;
    }
    return a.generatedColumn - b.generatedColumn;
  });

  const sizes = {};
  let mappedBytes = 0;

  for (let index = 0; index < mappings.length; index += 1) {
    const current = mappings[index];
    if (!current.source) {
      continue;
    }

    const next = mappings[index + 1];
    let size = 1;
    if (next && next.generatedLine === current.generatedLine) {
      size = Math.max(next.generatedColumn - current.generatedColumn, 1);
    }

    sizes[current.source] = (sizes[current.source] || 0) + size;
    mappedBytes += size;
  }

  return {sizes, mappedBytes};
}

async function analyze(bundlePath, mapPath, outJsonPath) {
  const bundleSize = fs.statSync(bundlePath).size;
  const raw = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  const consumer = await Promise.resolve(new SourceMapConsumer(raw));
  const {sizes, mappedBytes} = estimateSizes(consumer);

  if (typeof consumer.destroy === 'function') {
    consumer.destroy();
  }

  const modules = Object.entries(sizes)
    .map(([source, size]) => ({source, size}))
    .sort((a, b) => b.size - a.size);

  const report = {
    bundlePath,
    bundleSize,
    mappedBytes,
    momentBytes: modules
      .filter(item => /[\\/]moment[\\/]/i.test(item.source))
      .reduce((sum, item) => sum + item.size, 0),
    dayjsBytes: modules
      .filter(item => /[\\/]dayjs[\\/]/i.test(item.source))
      .reduce((sum, item) => sum + item.size, 0),
    topModules: modules.slice(0, 25),
    dateLibraryModules: modules.filter(item =>
      /[\\/](moment|dayjs)[\\/]/i.test(item.source),
    ),
  };

  fs.mkdirSync(path.dirname(outJsonPath), {recursive: true});
  fs.writeFileSync(outJsonPath, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify(
      {
        bundleSize: report.bundleSize,
        mappedBytes: report.mappedBytes,
        momentBytes: report.momentBytes,
        dayjsBytes: report.dayjsBytes,
        dateLibraryModules: report.dateLibraryModules,
      },
      null,
      2,
    ),
  );
}

const bundlePath = process.argv[2] || 'dist/index.android.bundle';
const mapPath = process.argv[3] || 'dist/index.android.bundle.map';
const outJsonPath = process.argv[4] || 'bundle-report/bundle-analysis.json';

analyze(bundlePath, mapPath, outJsonPath).catch(error => {
  console.error(error);
  process.exit(1);
});
