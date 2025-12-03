import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { AppLanguageContext } from '@/config/app-language-context';

interface StatisticsSectionProps {
  totalTranslations: number;
  todayTranslations: number;
  mostUsedLanguage: string | null;
  mostTranslatedWord: string | null;
  language: AppLanguageContext['dashboard']['statistics'];
}

export function StatisticsSection({
  totalTranslations,
  todayTranslations,
  mostUsedLanguage,
  mostTranslatedWord,
  language,
}: StatisticsSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {language.totalTranslations}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalTranslations}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {language.todayTranslations}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{todayTranslations}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {language.mostUsedLanguage}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mostUsedLanguage ? (
            <Badge variant="secondary" className="text-lg">
              {mostUsedLanguage.toUpperCase()}
            </Badge>
          ) : (
            <div className="text-sm text-muted-foreground">-</div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {language.mostTranslatedWord}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mostTranslatedWord ? (
            <div className="text-lg font-semibold capitalize">
              {mostTranslatedWord}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">-</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

