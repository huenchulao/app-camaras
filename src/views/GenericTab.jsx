import React from 'react';
import { ACCENT_COLOR, TEXT_DARK } from '../utils/constants';

const GenericTab = ({ title, subtitle, icon: IconComponent }) => { // eslint-disable-line no-unused-vars
    const commonClasses = "flex flex-col items-center justify-center p-4 text-center";

    return (
        <div className={commonClasses} style={{ color: TEXT_DARK, minHeight: 'calc(100vh - 4rem)' }}>
            <IconComponent size={48} className="mb-4" style={{ color: ACCENT_COLOR }} />
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-2 text-lg">{subtitle}</p>
        </div>
    );
};

export default GenericTab;
