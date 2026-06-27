const elasticsearch = require("../../config/connections/elasticsearch");
const env = require("../../config/env");
const { MAX_LIMIT } = require("../../utils/pagination");
const assetService = require("./assetService");

function mapAlertHit(hit) {
  const source = hit._source;

  return {
    timestamp: source.timestamp,
    source_ip: source.src_ip,
    target_ip: source.network_target_ip,
    alert_name: source.signature_name,
    severity: source.severity
  };
}

async function searchAlertsByTargetIps(targetIps, pagination) {
  if (!targetIps.length) {
    return {
      total: 0,
      data: []
    };
  }

  const result = await elasticsearch.search({
    index: env.alertIndex,
    from: pagination.from,
    size: pagination.limit,
    track_total_hits: true,
    sort: [{ timestamp: { order: "desc" } }],
    query: {
      terms: {
        network_target_ip: targetIps
      }
    }
  });

  return {
    total: result.hits.total.value,
    data: result.hits.hits.map(mapAlertHit)
  };
}

async function getFilteredAlerts(filters, pagination) {
  const assets = await assetService.findAssets(filters);
  const targetIps = assets.map((asset) => asset.host_identifier_local);

  return searchAlertsByTargetIps(targetIps, pagination);
}

async function getTopTargetedAssets() {
  const result = await elasticsearch.search({
    index: env.alertIndex,
    size: 0,
    aggs: {
      top_targets: {
        terms: {
          field: "network_target_ip",
          size: 5,
          order: {
            _count: "desc"
          }
        }
      }
    }
  });

  const buckets = result.aggregations.top_targets.buckets;
  const targetIps = buckets.map((bucket) => bucket.key);
  const assetMap = await assetService.findAssetsByIps(targetIps);

  return buckets.map((bucket) => {
    const asset = assetMap.get(bucket.key);

    return {
      target_ip: bucket.key,
      total_attacks: bucket.doc_count,
      asset_name: asset ? asset.asset_name : null,
      department: asset ? asset.department_owner : null
    };
  });
}

async function searchAlertsBySourceIps(sourceIps) {
  if (!sourceIps.length) {
    return {
      total: 0,
      data: []
    };
  }

  const result = await elasticsearch.search({
    index: env.alertIndex,
    size: MAX_LIMIT,
    track_total_hits: true,
    sort: [{ timestamp: { order: "desc" } }],
    query: {
      terms: {
        src_ip: sourceIps
      }
    }
  });

  return {
    total: result.hits.total.value,
    data: result.hits.hits.map(mapAlertHit)
  };
}

async function pingElasticsearch() {
  await elasticsearch.ping();
}

module.exports = {
  getFilteredAlerts,
  getTopTargetedAssets,
  searchAlertsBySourceIps,
  pingElasticsearch
};
