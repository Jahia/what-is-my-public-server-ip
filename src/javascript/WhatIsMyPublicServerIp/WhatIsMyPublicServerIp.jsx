import React from 'react';
import {useQuery} from '@apollo/client';
import {useTranslation} from 'react-i18next';
import {Header, LayoutContent, Loader, Paper} from '@jahia/moonstone';
import styles from './WhatIsMyPublicServerIp.module.scss';
import {GET_WHAT_IS_MY_PUBLIC_SERVER_IP} from './WhatIsMyPublicServerIp.gql';

export function WhatIsMyPublicServerIp() {
    const {t} = useTranslation('what-is-my-public-server-ip');
    const {data, loading, error} = useQuery(GET_WHAT_IS_MY_PUBLIC_SERVER_IP, {fetchPolicy: 'network-only'});

    React.useEffect(() => {
        document.title = `${t('label')} — Jahia Administration`;
    }, [t]);

    return (
        <LayoutContent hasPadding className={styles.wip_layout} header={<Header title={t('label')}/>}>
            {/* Two fixed-role live regions — AT caches role at registration; dynamic mutation is ignored */}
            <div role="status" aria-live="polite" aria-atomic="true" className={styles.wip_sr_only}>
                {loading ? t('whatIsMyPublicServerIp.loading') : ''}
            </div>
            <div role="alert" aria-live="assertive" aria-atomic="true" className={styles.wip_sr_only}>
                {error ? t('whatIsMyPublicServerIp.error') : ''}
            </div>

            {loading && (
                <div className={styles.loaderWrapper} aria-hidden="true">
                    <Loader size="big"/>
                </div>
            )}

            {error && (
                <div aria-hidden="true" className={styles.wip_errorBanner}>
                    {t('whatIsMyPublicServerIp.error')}
                </div>
            )}

            {!loading && !error && (
                <Paper className={styles.wip_card}>
                    <dl className={styles.ipDefinition}>
                        <dt className={styles.ipLabel}>{t('whatIsMyPublicServerIp.title')}</dt>
                        <dd className={styles.ipValue}>
                            {data?.whatIsMyPublicServerIp?.ip}
                        </dd>
                    </dl>
                </Paper>
            )}
        </LayoutContent>
    );
}

export default WhatIsMyPublicServerIp;
