'use client';

import { FormEvent, useMemo, useState, useTransition } from 'react';
import clsx from 'clsx';

import { AutomationConfig, AutomationResult, PlatformConfig, SocialPlatform } from '@/lib/types';

const platformLabels: Record<SocialPlatform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  pinterest: 'Pinterest',
  youtube: 'YouTube'
};

const badgeClasses: Record<SocialPlatform, string> = {
  facebook: 'bg-blue-100 text-blue-700 border-blue-200',
  instagram: 'bg-pink-100 text-pink-700 border-pink-200',
  pinterest: 'bg-red-100 text-red-700 border-red-200',
  youtube: 'bg-rose-100 text-rose-700 border-rose-200'
};

const initialConfig: AutomationConfig = {
  categories: ['Gadgets', 'Home Decor', 'Beauty'],
  maxProducts: 6,
  minTrendingScore: 70,
  affiliate: {
    amazonMarketplace: 'IN',
    amazonTag: '',
    amazonAccessKey: '',
    amazonSecretKey: '',
    flipkartAffiliateId: '',
    flipkartToken: '',
    meeshoAffiliateId: '',
    fallbackAffiliateUrl: ''
  },
  content: {
    brandVoice: 'High-energy, persuasive, and trust-building with social proof.',
    callToAction: 'Tap the link to claim this viral deal before it expires!',
    hashtags: ['ViralFinds', 'DealAlert', 'SmartShopping', 'AffiliateMarketing'],
    language: 'English',
    videoScriptStyle: 'Short-form storytelling with pattern interrupts.'
  },
  scheduling: {
    runMode: 'single',
    cron: undefined,
    timezone: 'Asia/Kolkata',
    bufferMinutesBetweenPosts: 20
  },
  targetPlatforms: {
    facebook: {
      enabled: true,
      pageId: '',
      accessToken: '',
      adAccountId: '',
      budgetPerPost: 500,
      campaignObjective: 'ENGAGEMENT'
    },
    instagram: {
      enabled: true,
      pageId: '',
      accessToken: '',
      extra: { instagramUserId: '' }
    },
    pinterest: {
      enabled: true,
      boardId: '',
      accessToken: ''
    },
    youtube: {
      enabled: false,
      channelId: '',
      accessToken: ''
    }
  }
};

function InputRow({
  label,
  description,
  children
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex w-full flex-col gap-1">
      <span className="text-sm font-semibold text-zinc-800">{label}</span>
      {description ? (
        <span className="text-xs text-zinc-500">{description}</span>
      ) : null}
      {children}
    </label>
  );
}

function PlatformToggle({
  platform,
  config,
  onChange
}: {
  platform: SocialPlatform;
  config: PlatformConfig;
  onChange: (patch: Partial<PlatformConfig>) => void;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900">{platformLabels[platform]}</span>
        <button
          type="button"
          className={clsx(
            'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors',
            config.enabled
              ? 'border-emerald-200 bg-emerald-100 text-emerald-700'
              : 'border-zinc-200 bg-zinc-100 text-zinc-500'
          )}
          onClick={() => onChange({ enabled: !config.enabled })}
        >
          {config.enabled ? 'Enabled' : 'Disabled'}
        </button>
      </div>
      <div className="mt-3 flex flex-col gap-2 text-xs text-zinc-500">
        {platform === 'facebook' && (
          <>
            <InputRow label="Page ID" description="Facebook Page ID or handle">
              <input
                type="text"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.pageId ?? ''}
                onChange={(event) => onChange({ pageId: event.target.value })}
                placeholder="123456789"
              />
            </InputRow>
            <InputRow label="Access Token" description="Long-lived page token with publish_pages scope">
              <input
                type="password"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.accessToken ?? ''}
                onChange={(event) => onChange({ accessToken: event.target.value })}
                placeholder="EAABsbCS1..."
              />
            </InputRow>
            <InputRow label="Ad Account ID" description="Required to boost posts automatically">
              <input
                type="text"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.adAccountId ?? ''}
                onChange={(event) => onChange({ adAccountId: event.target.value })}
                placeholder="1234567890"
              />
            </InputRow>
            <InputRow label="Budget Per Post (₹)" description="Daily budget assigned to boost campaigns">
              <input
                type="number"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.budgetPerPost ?? 0}
                onChange={(event) => onChange({ budgetPerPost: Number(event.target.value) })}
              />
            </InputRow>
          </>
        )}
        {platform === 'instagram' && (
          <>
            <InputRow label="Instagram Business ID" description="IG Business account ID linked to Facebook page">
              <input
                type="text"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.extra?.instagramUserId ?? ''}
                onChange={(event) =>
                  onChange({ extra: { ...(config.extra ?? {}), instagramUserId: event.target.value } })
                }
                placeholder="178414..."
              />
            </InputRow>
            <InputRow label="Access Token">
              <input
                type="password"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.accessToken ?? ''}
                onChange={(event) => onChange({ accessToken: event.target.value })}
                placeholder="EAABsbCS1..."
              />
            </InputRow>
          </>
        )}
        {platform === 'pinterest' && (
          <>
            <InputRow label="Board ID">
              <input
                type="text"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.boardId ?? ''}
                onChange={(event) => onChange({ boardId: event.target.value })}
                placeholder="1234567890"
              />
            </InputRow>
            <InputRow label="Access Token">
              <input
                type="password"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.accessToken ?? ''}
                onChange={(event) => onChange({ accessToken: event.target.value })}
                placeholder="Your Pinterest token"
              />
            </InputRow>
          </>
        )}
        {platform === 'youtube' && (
          <>
            <InputRow label="Channel ID">
              <input
                type="text"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.channelId ?? ''}
                onChange={(event) => onChange({ channelId: event.target.value })}
                placeholder="UC....."
              />
            </InputRow>
            <InputRow label="OAuth Access Token" description="Token with youtube.upload scope">
              <input
                type="password"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                value={config.accessToken ?? ''}
                onChange={(event) => onChange({ accessToken: event.target.value })}
                placeholder="ya29.a0..."
              />
            </InputRow>
          </>
        )}
      </div>
    </div>
  );
}

function ResultPanel({ result }: { result: AutomationResult }) {
  return (
    <section className="mt-12 grid gap-6 rounded-3xl border border-emerald-100 bg-white/70 p-8 shadow-xl shadow-emerald-100/40">
      <header className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-emerald-900">Automation Report</h2>
        <p className="text-sm text-emerald-700">{result.summary}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 p-4">
          <h3 className="text-sm font-semibold text-zinc-800">Products Selected</h3>
          <ul className="mt-3 flex flex-col gap-3">
            {result.products.map((product) => (
              <li key={product.id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                <div className="text-sm font-medium text-zinc-800">{product.title}</div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span>₹{product.price}</span>
                  <span>Score: {product.trendingScore}</span>
                  <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-xs uppercase tracking-wide text-zinc-500">
                    {product.source}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-4">
          <h3 className="text-sm font-semibold text-zinc-800">Platform Delivery</h3>
          <ul className="mt-3 flex flex-col gap-3">
            {result.posts.map((post, index) => (
              <li
                key={`${post.platform}-${index}`}
                className={clsx(
                  'rounded-xl border p-3 text-sm',
                  post.status === 'posted'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : post.status === 'failed'
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{platformLabels[post.platform]}</span>
                  <span className="text-xs uppercase">
                    {post.status === 'posted' ? 'posted' : post.status}
                  </span>
                </div>
                <p className="mt-1 text-xs">{post.message.slice(0, 120)}</p>
                {post.permalink ? (
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    View Post
                  </a>
                ) : null}
                {post.errors?.length ? (
                  <div className="mt-2 rounded-lg bg-white/70 p-2 text-xs text-rose-600">
                    {post.errors.join(' ')}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {result.errors?.length ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <h3 className="text-sm font-semibold text-rose-700">Warnings</h3>
          <ul className="mt-2 flex flex-col gap-2 text-xs text-rose-600">
            {result.errors.map((error, index) => (
              <li key={`${error.stage}-${index}`}>
                <strong>{error.stage}:</strong> {error.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <footer className="text-xs text-zinc-500">
        Started at {new Date(result.startedAt).toLocaleString()} — completed at{' '}
        {result.completedAt ? new Date(result.completedAt).toLocaleString() : 'pending'}
      </footer>
    </section>
  );
}

export default function Home() {
  const [config, setConfig] = useState<AutomationConfig>(initialConfig);
  const [result, setResult] = useState<AutomationResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activePlatforms = useMemo(
    () =>
      (Object.keys(config.targetPlatforms) as SocialPlatform[]).filter(
        (key) => config.targetPlatforms[key].enabled
      ),
    [config.targetPlatforms]
  );

  const handleConfigChange = (patch: Partial<AutomationConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handlePlatformChange = (platform: SocialPlatform, patch: Partial<PlatformConfig>) => {
    setConfig((prev) => ({
      ...prev,
      targetPlatforms: {
        ...prev.targetPlatforms,
        [platform]: { ...prev.targetPlatforms[platform], ...patch }
      }
    }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setResult(null);

    startTransition(async () => {
      try {
        const response = await fetch('/api/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...config,
            content: {
              ...config.content,
              hashtags: config.content.hashtags.map((tag) =>
                tag.startsWith('#') ? tag.replace('#', '') : tag
              )
            }
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.details ?? 'Automation failed.');
        }

        const automationResult = (await response.json()) as AutomationResult;
        setResult(automationResult);
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Unexpected error occurred.');
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-sky-100 pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-16 md:px-10">
        <header className="rounded-3xl bg-white/80 p-10 shadow-2xl shadow-emerald-200/50 backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-500">
                Affiliate Growth Autopilot
              </p>
              <h1 className="mt-3 text-3xl font-bold text-zinc-900 md:text-4xl">
                Launch a fully automated affiliate funnel in minutes
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-zinc-600 md:text-base">
                Discover viral products from Amazon, Flipkart, and Meesho, remix Pinterest creatives,
                generate persuasive copy with AI, and publish cross-channel campaigns that auto-boost
                themselves.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-sm text-emerald-700 shadow-lg shadow-emerald-200/70">
              <div className="font-semibold">Automation Blueprint</div>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
                <li>Market intelligence across Amazon • Flipkart • Meesho</li>
                <li>AI creative studio with Pinterest swipe files</li>
                <li>Omni-channel publishing + budget-aware boosting</li>
              </ul>
            </div>
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-8 rounded-3xl border border-zinc-200 bg-white/90 p-8 shadow-xl shadow-zinc-200/60 backdrop-blur"
          >
            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-zinc-900">Discovery Strategy</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InputRow label="Product Categories">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.categories.join(', ')}
                    onChange={(event) =>
                      handleConfigChange({
                        categories: event.target.value
                          .split(',')
                          .map((value) => value.trim())
                          .filter(Boolean)
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Maximum Products">
                  <input
                    type="number"
                    min={1}
                    max={20}
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.maxProducts}
                    onChange={(event) => handleConfigChange({ maxProducts: Number(event.target.value) })}
                  />
                </InputRow>
                <InputRow label="Minimum Trending Score">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.minTrendingScore ?? 0}
                    onChange={(event) => handleConfigChange({ minTrendingScore: Number(event.target.value) })}
                  />
                </InputRow>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-zinc-900">Affiliate Credentials</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InputRow label="Amazon Associate Tag">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.amazonTag ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, amazonTag: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Amazon Access Key">
                  <input
                    type="password"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.amazonAccessKey ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, amazonAccessKey: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Amazon Secret Key">
                  <input
                    type="password"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.amazonSecretKey ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, amazonSecretKey: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Flipkart Affiliate ID">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.flipkartAffiliateId ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, flipkartAffiliateId: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Flipkart Token">
                  <input
                    type="password"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.flipkartToken ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, flipkartToken: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Meesho Affiliate ID">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.affiliate.meeshoAffiliateId ?? ''}
                    onChange={(event) =>
                      handleConfigChange({
                        affiliate: { ...config.affiliate, meeshoAffiliateId: event.target.value }
                      })
                    }
                  />
                </InputRow>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-zinc-900">AI Voice & Creative Brief</h2>
              <div className="grid gap-4">
                <InputRow label="Brand Voice">
                  <textarea
                    className="min-h-[80px] rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.content.brandVoice}
                    onChange={(event) =>
                      handleConfigChange({
                        content: { ...config.content, brandVoice: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Call To Action">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.content.callToAction}
                    onChange={(event) =>
                      handleConfigChange({
                        content: { ...config.content, callToAction: event.target.value }
                      })
                    }
                  />
                </InputRow>
                <InputRow label="Hashtags (comma separated)">
                  <input
                    type="text"
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    value={config.content.hashtags.join(', ')}
                    onChange={(event) =>
                      handleConfigChange({
                        content: {
                          ...config.content,
                          hashtags: event.target.value
                            .split(',')
                            .map((value) => value.replace('#', '').trim())
                            .filter(Boolean)
                        }
                      })
                    }
                  />
                </InputRow>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-zinc-900">Publishing Stack</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {(Object.keys(config.targetPlatforms) as SocialPlatform[]).map((platform) => (
                  <PlatformToggle
                    key={platform}
                    platform={platform}
                    config={config.targetPlatforms[platform]}
                    onChange={(patch) => handlePlatformChange(platform, patch)}
                  />
                ))}
              </div>
              <p className="text-xs text-zinc-500">
                Provide platform credentials to activate real publishing. Leave blank to simulate the
                workflow with mock data.
              </p>
            </section>

            <section className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                {activePlatforms.map((platform) => (
                  <span
                    key={platform}
                    className={clsx(
                      'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
                      badgeClasses[platform]
                    )}
                  >
                    {platformLabels[platform]}
                  </span>
                ))}
              </div>
              <p className="text-xs text-zinc-500">
                Automation will iterate through the highest scoring products, assemble creatives from
                Pinterest, generate scripts via OpenAI (if configured), and publish to every enabled
                channel.
              </p>
            </section>

            <div className="flex items-center justify-between">
              <div className="text-xs text-zinc-500">
                {isPending ? 'Executing automation...' : 'Ready to launch automation.'}
              </div>
              <button
                type="submit"
                className="rounded-full bg-emerald-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
                disabled={isPending}
              >
                {isPending ? 'Running...' : 'Deploy Automation'}
              </button>
            </div>
            {errorMessage ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {errorMessage}
              </div>
            ) : null}
          </form>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-lg shadow-emerald-200/60">
              <h3 className="text-lg font-semibold text-emerald-900">How it works</h3>
              <ol className="mt-4 flex flex-col gap-3 text-sm text-emerald-700">
                <li>
                  <strong className="font-semibold">1. Trend Mining:</strong> Pull top performers from
                  Amazon, Flipkart, and Meesho with commission-aware scoring.
                </li>
                <li>
                  <strong className="font-semibold">2. Creative Remix:</strong> Source viral inspiration
                  from Pinterest, then craft copy & scripts in your brand voice.
                </li>
                <li>
                  <strong className="font-semibold">3. Multi-Channel Launch:</strong> Post everywhere,
                  attach affiliate links, and optionally trigger ad boosts.
                </li>
              </ol>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-lg shadow-zinc-200/60">
              <h3 className="text-lg font-semibold text-zinc-900">Environment Setup</h3>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 text-sm text-zinc-600">
                <li>Store API keys securely using Vercel environment variables.</li>
                <li>Grant publish permissions for each social platform via official APIs.</li>
                <li>Configure Vercel Cron (optional) to run the automation on a schedule.</li>
              </ul>
            </div>
            {result ? <ResultPanel result={result} /> : null}
          </aside>
        </main>
      </div>
    </div>
  );
}
