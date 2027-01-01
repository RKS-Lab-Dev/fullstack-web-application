
CREATE TABLE IF NOT EXISTS reports (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    reference VARCHAR(50) NOT NULL UNIQUE,

    category VARCHAR(50) NOT NULL
        CHECK (category IN ('SOC', 'Pentest', 'Vulnerability Assessment')),

    severity VARCHAR(20) NOT NULL
        CHECK (severity IN ('Critical', 'High', 'Medium', 'Low')),

    status VARCHAR(20) NOT NULL DEFAULT 'Draft'
        CHECK (status IN ('Draft', 'In Review', 'Published')),

    report_date DATE NOT NULL DEFAULT CURRENT_DATE,
    summary TEXT NOT NULL,
    methodology TEXT NOT NULL,
    observations TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    conclusion TEXT NOT NULL,
    recommendations TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reports_category
    ON reports(category);

CREATE INDEX IF NOT EXISTS idx_reports_status
    ON reports(status);

CREATE INDEX IF NOT EXISTS idx_reports_report_date
    ON reports(report_date DESC);
