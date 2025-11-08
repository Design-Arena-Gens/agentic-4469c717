import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { runAutomation } from '@/lib/workflow/automation';
import { SocialPlatform } from '@/lib/types';

const platformConfigSchema = z.object({
  enabled: z.boolean().default(false),
  accessToken: z.string().optional(),
  pageId: z.string().optional(),
  boardId: z.string().optional(),
  channelId: z.string().optional(),
  adAccountId: z.string().optional(),
  businessAccountId: z.string().optional(),
  budgetPerPost: z.number().optional(),
  campaignObjective: z.string().optional(),
  extra: z.record(z.string(), z.string()).optional()
});

const automationSchema = z.object({
  categories: z.array(z.string()).min(1),
  maxProducts: z.number().min(1).max(20).default(6),
  minTrendingScore: z.number().optional(),
  targetPlatforms: z.record(z.string(), platformConfigSchema),
  affiliate: z.object({
    amazonTag: z.string().optional(),
    amazonMarketplace: z.string().optional(),
    amazonAccessKey: z.string().optional(),
    amazonSecretKey: z.string().optional(),
    flipkartAffiliateId: z.string().optional(),
    flipkartToken: z.string().optional(),
    meeshoAffiliateId: z.string().optional(),
    fallbackAffiliateUrl: z.string().optional()
  }),
  content: z.object({
    brandVoice: z.string(),
    callToAction: z.string(),
    hashtags: z.array(z.string()).default([]),
    language: z.string().default('English'),
    videoScriptStyle: z.string().default('Direct response, upbeat')
  }),
  scheduling: z.object({
    runMode: z.enum(['single', 'recurring']),
    cron: z.string().optional(),
    timezone: z.string().optional(),
    bufferMinutesBetweenPosts: z.number().optional()
  })
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = automationSchema.parse(body);

    const normalizedPlatforms = Object.entries(parsed.targetPlatforms).reduce(
      (acc, [key, value]) => {
        const platform = key as SocialPlatform;
        acc[platform] = value;
        return acc;
      },
      {} as Record<SocialPlatform, z.infer<typeof platformConfigSchema>>
    );

    const result = await runAutomation({
      ...parsed,
      targetPlatforms: normalizedPlatforms
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Automation error:', error);
    return NextResponse.json(
      {
        error: 'Failed to execute automation.',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 400 }
    );
  }
}
