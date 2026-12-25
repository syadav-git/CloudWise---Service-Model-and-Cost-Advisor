CREATE TABLE scenarios (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, recommendation jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE workloads (scenario_id uuid PRIMARY KEY REFERENCES scenarios(id) ON DELETE CASCADE, input jsonb NOT NULL);
CREATE TABLE cost_estimates (scenario_id uuid PRIMARY KEY REFERENCES scenarios(id) ON DELETE CASCADE, breakdown jsonb NOT NULL, cheapest text NOT NULL);
CREATE TABLE scaling_results (scenario_id uuid PRIMARY KEY REFERENCES scenarios(id) ON DELETE CASCADE, result jsonb NOT NULL);
