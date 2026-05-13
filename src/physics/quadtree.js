export class QuadTree {
  constructor(boundary, capacity = 6, depth = 0, maxDepth = 8) {
    this.boundary = boundary;
    this.capacity = capacity;
    this.depth = depth;
    this.maxDepth = maxDepth;
    this.bodies = [];
    this.divided = false;
    this.mass = 0;
    this.centerX = 0;
    this.centerY = 0;
  }

  contains(body) {
    const { x, y, w, h } = this.boundary;
    return body.x >= x && body.x <= x + w && body.y >= y && body.y <= y + h;
  }

  subdivide() {
    const { x, y, w, h } = this.boundary;
    const hw = w / 2;
    const hh = h / 2;
    this.children = [
      new QuadTree({ x, y, w: hw, h: hh }, this.capacity, this.depth + 1, this.maxDepth),
      new QuadTree({ x: x + hw, y, w: hw, h: hh }, this.capacity, this.depth + 1, this.maxDepth),
      new QuadTree({ x, y: y + hh, w: hw, h: hh }, this.capacity, this.depth + 1, this.maxDepth),
      new QuadTree({ x: x + hw, y: y + hh, w: hw, h: hh }, this.capacity, this.depth + 1, this.maxDepth),
    ];
    this.divided = true;
  }

  insert(body) {
    if (!this.contains(body)) return false;

    const totalMass = this.mass + body.mass;
    this.centerX = totalMass ? (this.centerX * this.mass + body.x * body.mass) / totalMass : body.x;
    this.centerY = totalMass ? (this.centerY * this.mass + body.y * body.mass) / totalMass : body.y;
    this.mass = totalMass;

    if (this.bodies.length < this.capacity || this.depth >= this.maxDepth) {
      this.bodies.push(body);
      return true;
    }

    if (!this.divided) this.subdivide();
    return this.children.some((child) => child.insert(body));
  }

  query(range, found = []) {
    if (!intersects(this.boundary, range)) return found;
    this.bodies.forEach((body) => {
      if (body.x >= range.x && body.x <= range.x + range.w && body.y >= range.y && body.y <= range.y + range.h) {
        found.push(body);
      }
    });
    if (this.divided) this.children.forEach((child) => child.query(range, found));
    return found;
  }
}

export function buildQuadTree(bodies, padding = 2400) {
  const tree = new QuadTree({ x: -padding, y: -padding, w: padding * 2, h: padding * 2 });
  bodies.filter((body) => body.alive).forEach((body) => tree.insert(body));
  return tree;
}

function intersects(a, b) {
  return !(b.x > a.x + a.w || b.x + b.w < a.x || b.y > a.y + a.h || b.y + b.h < a.y);
}
