'use client';

/**
 * Bonuses Page
 *
 * View and claim available bonuses
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  ArrowLeft,
  Gift,
  Sparkles,
  Clock,
  Check,
  Info,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, mockBonuses } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function BonusesPage() {
  const [selectedBonus, setSelectedBonus] = useState<typeof mockBonuses[0] | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const { toast } = useToast();

  const availableBonuses = mockBonuses.filter((b) => b.status === 'available');
  const activeBonuses = mockBonuses.filter((b) => b.status === 'active');
  const claimedBonuses = mockBonuses.filter((b) => b.status === 'claimed');

  const handleClaimBonus = () => {
    if (!selectedBonus) return;

    toast({
      title: 'Bonus Claimed!',
      description: `You've successfully claimed ${formatCurrency(selectedBonus.amount)}. Check your wallet!`,
    });

    setShowDetailsDialog(false);
    setSelectedBonus(null);
  };

  const BonusCard = ({ bonus }: { bonus: typeof mockBonuses[0] }) => {
    const isAvailable = bonus.status === 'available';
    const isActive = bonus.status === 'active';

    return (
      <Card
        className={`glass-card transition-all hover:scale-[1.02] ${
          isAvailable ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5' : ''
        }`}
      >
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge
              className={
                isAvailable
                  ? 'gold-gradient'
                  : isActive
                  ? 'bg-green-500/20 text-green-500'
                  : 'bg-gray-500/20 text-gray-500'
              }
            >
              {bonus.type.toUpperCase()}
            </Badge>
            <div className="text-2xl font-bold text-primary">{formatCurrency(bonus.amount)}</div>
          </div>
          <CardTitle className="mt-3">{bonus.title}</CardTitle>
          <CardDescription>{bonus.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Requirements */}
            <div className="glass-card rounded-lg p-3">
              <div className="mb-1 text-xs text-muted-foreground">Requirements</div>
              <ul className="space-y-1 text-sm">
                {bonus.requirements?.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Wager & Expiry */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Info className="h-3 w-3" />
                Wager: {bonus.wagerRequirement}x
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" />
                {bonus.expiryDays}d validity
              </div>
            </div>

            {/* Action Button */}
            {isAvailable && (
              <Button
                className="w-full gold-gradient font-semibold"
                onClick={() => {
                  setSelectedBonus(bonus);
                  setShowDetailsDialog(true);
                }}
              >
                <Gift className="mr-2 h-4 w-4" />
                Claim Bonus
              </Button>
            )}
            {isActive && (
              <Button variant="outline" className="w-full" disabled>
                <Check className="mr-2 h-4 w-4" />
                Active
              </Button>
            )}
            {bonus.status === 'claimed' && (
              <Button variant="outline" className="w-full" disabled>
                Claimed
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Bonus Center</h1>
            <p className="text-muted-foreground">Claim exciting bonuses and rewards</p>
          </div>
        </div>

        {/* Available Bonuses */}
        {availableBonuses.length > 0 && (
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Available Bonuses ({availableBonuses.length})</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {availableBonuses.map((bonus) => (
                <BonusCard key={bonus.id} bonus={bonus} />
              ))}
            </div>
          </div>
        )}

        {/* Active Bonuses */}
        {activeBonuses.length > 0 && (
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <Check className="h-6 w-6 text-green-500" />
              <h2 className="text-2xl font-bold">Active Bonuses ({activeBonuses.length})</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeBonuses.map((bonus) => (
                <BonusCard key={bonus.id} bonus={bonus} />
              ))}
            </div>
          </div>
        )}

        {/* Claimed Bonuses */}
        {claimedBonuses.length > 0 && (
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Gift className="h-6 w-6 text-muted-foreground" />
              <h2 className="text-2xl font-bold">Claimed Bonuses ({claimedBonuses.length})</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {claimedBonuses.map((bonus) => (
                <BonusCard key={bonus.id} bonus={bonus} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {availableBonuses.length === 0 && activeBonuses.length === 0 && claimedBonuses.length === 0 && (
          <Card className="glass-card">
            <CardContent className="py-16 text-center">
              <Gift className="mx-auto mb-4 h-16 w-16 text-muted-foreground opacity-50" />
              <h3 className="mb-2 text-xl font-semibold">No Bonuses Available</h3>
              <p className="text-muted-foreground">Check back later for exciting new offers!</p>
            </CardContent>
          </Card>
        )}

        {/* Bonus Details Dialog */}
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent className="glass-card">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                {selectedBonus?.title}
              </DialogTitle>
              <DialogDescription>{selectedBonus?.description}</DialogDescription>
            </DialogHeader>

            {selectedBonus && (
              <div className="space-y-4">
                <div className="glass-card rounded-lg p-4">
                  <div className="mb-2 text-sm text-muted-foreground">Bonus Amount</div>
                  <div className="text-3xl font-bold text-primary">
                    {formatCurrency(selectedBonus.amount)}
                  </div>
                </div>

                <div className="glass-card rounded-lg p-4">
                  <div className="mb-2 text-sm text-muted-foreground">Requirements</div>
                  <ul className="space-y-2">
                    {selectedBonus.requirements?.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card rounded-lg p-3">
                    <div className="mb-1 text-xs text-muted-foreground">Wager Requirement</div>
                    <div className="font-semibold">{selectedBonus.wagerRequirement}x</div>
                  </div>
                  <div className="glass-card rounded-lg p-3">
                    <div className="mb-1 text-xs text-muted-foreground">Valid For</div>
                    <div className="font-semibold">{selectedBonus.expiryDays} days</div>
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDetailsDialog(false)}>
                Cancel
              </Button>
              <Button className="gold-gradient" onClick={handleClaimBonus}>
                Claim Bonus
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
