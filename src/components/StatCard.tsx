'use client'

import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  className?: string
  size?: 'default' | 'large'
}

export function StatCard({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue,
  className,
  size = 'default'
}: StatCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-success' : trend === 'down' ? 'text-error' : 'text-text-tertiary'
  
  return (
    <div className={cn(
      "bg-bg-raised border border-border-default rounded-lg p-4 interactive hover:border-border-strong",
      size === 'large' && "p-6",
      className
    )}>
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-text-secondary text-xs font-medium uppercase tracking-wider">{title}</h3>
        {trend && (
          <div className={cn("flex items-center gap-1 text-xs", trendColor)}>
            <TrendIcon className="w-3 h-3" />
            <span className="font-variant-numeric">{trendValue}</span>
          </div>
        )}
      </div>
      
      <div className={cn(
        "font-semibold text-text-primary font-variant-numeric tracking-tight",
        size === 'large' ? "text-3xl" : "text-2xl"
      )}>
        {value}
      </div>
      
      {subtitle && (
        <p className="text-text-tertiary text-xs mt-1">{subtitle}</p>
      )}
    </div>
  )
}