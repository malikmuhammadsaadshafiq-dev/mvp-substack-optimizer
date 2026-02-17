'use client'

import { useState } from 'react'
import { MoreHorizontal, Trash2, Edit2, Users, DollarSign, Activity } from 'lucide-react'
import { cn, formatCurrency, calculateWastedSpend } from '@/lib/utils'

interface Subscription {
  id: string
  name: string
  vendor: string
  totalSeats: number
  utilizedSeats: number
  annualCost: number
  renewalDate: string
  department: string
  category: string
}

interface SubscriptionCardProps {
  subscription: Subscription
  onEdit: (sub: Subscription) => void
  onDelete: (id: string) => void
}

export function SubscriptionCard({ subscription, onEdit, onDelete }: SubscriptionCardProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  
  const utilizationRate = Math.round((subscription.utilizedSeats / subscription.totalSeats) * 100)
  const wastedAmount = calculateWastedSpend(subscription.annualCost, subscription.totalSeats, subscription.utilizedSeats)
  const isUnderutilized = utilizationRate < 60
  
  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(subscription.id)
    }, 150)
  }
  
  return (
    <div 
      className={cn(
        "group relative bg-bg-raised border border-border-default rounded-lg p-4 interactive hover:border-border-strong",
        isDeleting && "opacity-0 scale-95"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-bg-base border border-border-default flex items-center justify-center text-text-secondary font-semibold text-sm">
            {subscription.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="font-medium text-text-primary text-sm leading-tight">{subscription.name}</h3>
            <p className="text-text-tertiary text-xs">{subscription.vendor}</p>
          </div>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-md hover:bg-bg-hover interactive focus-ring"
          >
            <MoreHorizontal className="w-4 h-4 text-text-secondary" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-bg-overlay border border-border-default rounded-lg shadow-lg py-1 z-10 min-w-[120px] fade-in">
              <button 
                onClick={() => { onEdit(subscription); setShowMenu(false); }}
                className="w-full px-3 py-1.5 text-left text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover flex items-center gap-2 interactive"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Edit
              </button>
              <button 
                onClick={() => { handleDelete(); setShowMenu(false); }}
                className="w-full px-3 py-1.5 text-left text-sm text-error hover:bg-bg-hover flex items-center gap-2 interactive"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Users className="w-3.5 h-3.5 text-text-tertiary" />
          <span className="font-variant-numeric">{subscription.utilizedSeats}/{subscription.totalSeats} seats</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <DollarSign className="w-3.5 h-3.5 text-text-tertiary" />
          <span className="font-variant-numeric">{formatCurrency(subscription.annualCost)}/yr</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-tertiary">Utilization</span>
          <span className={cn(
            "font-medium font-variant-numeric",
            isUnderutilized ? "text-warning" : "text-success"
          )}>
            {utilizationRate}%
          </span>
        </div>
        <div className="h-1.5 bg-bg-base rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-300",
              isUnderutilized ? "bg-warning" : "bg-success"
            )}
            style={{ width: `${Math.min(utilizationRate, 100)}%` }}
          />
        </div>
        
        {wastedAmount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-error mt-2">
            <Activity className="w-3 h-3" />
            <span className="font-variant-numeric">{formatCurrency(wastedAmount)} wasted annually</span>
          </div>
        )}
      </div>
      
      <div className="mt-3 pt-3 border-t border-border-default flex items-center justify-between text-xs text-text-tertiary">
        <span>{subscription.department}</span>
        <span>Renews {formatCurrency(subscription.renewalDate)}</span>
      </div>
    </div>
  )
}